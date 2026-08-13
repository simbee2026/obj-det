/* =========================================================
   OBJECT HUNT — arcade mode controller
   Timed, random-target scavenger hunt using whatever the
   loaded model already knows (see config.js ARCADE_ITEMS).
   No mode selection needed — pick a duration and go.
   ========================================================= */

(function () {
  const SCAN_INTERVAL_MS = 550;
  const FOUND_PAUSE_MS = 1100; // shorter than practice mode — keeps arcade pace snappy
  const COUNTDOWN_START = 5;
  const CROP_CANVAS_W = 640;
  const CROP_CANVAS_H = 480; // 4:3, matches .video-frame / .cropper-wrap aspect ratio

  const els = {};
  let detector = null;
  let stream = null;

  let pool = [];
  let shuffledQueue = []; // "shuffle bag" — every item is served once before any repeat
  let currentItem = null;
  let previousClassName = null;

  let score = 0;
  let skipCount = 0;
  let foundLog = [];

  let timeLeft = 0;
  let timerId = null;
  let pendingDuration = null;
  let countdownTimeoutId = null;

  let scanning = false;
  let scanBusy = false;
  let paused = false;
  let playing = false;

  // cropper state
  let cropImage = null;
  let cropScale = 1;
  let cropBaseScale = 1;
  let cropOffsetX = 0;
  let cropOffsetY = 0;
  let cropDragging = false;
  let cropDragStart = { x: 0, y: 0, offX: 0, offY: 0 };

  function cacheEls() {
    els.targetEmoji = document.getElementById("target-emoji");
    els.targetName = document.getElementById("target-name");
    els.scoreValue = document.getElementById("score-value");
    els.timerPill = document.getElementById("timer-pill");
    els.video = document.getElementById("video");
    els.overlay = document.getElementById("overlay");
    els.placeholder = document.getElementById("stage-placeholder");
    els.scanIndicator = document.getElementById("scan-indicator");
    els.foundOverlay = document.getElementById("found-overlay");
    els.foundLabel = document.getElementById("found-label");
    els.btnSkip = document.getElementById("btn-skip");
    els.detectionList = document.getElementById("detection-list");

    els.btnUpload = document.getElementById("btn-upload");
    els.uploadInput = document.getElementById("upload-input");

    els.countdownOverlay = document.getElementById("countdown-overlay");
    els.countdownNumber = document.getElementById("countdown-number");
    els.countdownLabel = document.getElementById("countdown-label");

    els.startModal = document.getElementById("start-modal");
    els.startModelStatus = document.getElementById("start-model-status");
    els.durationGrid = document.getElementById("duration-grid");
    els.durationBtns = Array.from(document.querySelectorAll(".duration-btn"));

    els.readyModal = document.getElementById("ready-modal");
    els.btnReadyConfirm = document.getElementById("btn-ready-confirm");
    els.btnReadyCancel = document.getElementById("btn-ready-cancel");

    els.cropModal = document.getElementById("crop-modal");
    els.cropperWrap = document.getElementById("cropper-wrap");
    els.cropperCanvas = document.getElementById("cropper-canvas");
    els.zoomSlider = document.getElementById("zoom-slider");
    els.btnCropConfirm = document.getElementById("btn-crop-confirm");
    els.btnCropCancel = document.getElementById("btn-crop-cancel");

    els.gameoverModal = document.getElementById("gameover-modal");
    els.finalScore = document.getElementById("final-score");
    els.foundChips = document.getElementById("found-chips");
    els.btnPlayAgain = document.getElementById("btn-play-again");
  }

  // ---- model loading ----
  async function initDetector() {
    detector = new ObjectDetector(MODEL_CONFIG);
    setStartStatus("loading");
    try {
      await detector.load();
      pool = getArcadePool();
      if (!pool.length) {
        setStartStatus("empty");
        return;
      }
      setStartStatus("ready");
      els.durationBtns.forEach((b) => (b.disabled = false));
    } catch (err) {
      console.error(err);
      setStartStatus("error");
    }
  }

  function setStartStatus(state) {
    els.startModelStatus.classList.remove("loading", "ok", "err");
    const span = els.startModelStatus.querySelector("span:last-child");
    if (state === "loading") {
      els.startModelStatus.classList.add("loading");
      span.textContent = I18N.t("arcade_model_loading");
    } else if (state === "ready") {
      els.startModelStatus.classList.add("ok");
      span.textContent = I18N.t("arcade_model_ready");
    } else if (state === "empty") {
      els.startModelStatus.classList.add("err");
      span.textContent = I18N.t("arcade_empty_pool");
    } else {
      els.startModelStatus.classList.add("err");
      span.textContent = I18N.t("arcade_model_error");
    }
  }

  // ---- camera ----
  async function startCamera() {
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
    } catch (err) {
      console.error(err);
      showToast(I18N.t("camera_denied"), "error");
      return false;
    }
    els.video.srcObject = stream;
    await els.video.play();
    els.video.style.display = "block";
    els.placeholder.style.display = "none";
    els.overlay.width = els.video.videoWidth;
    els.overlay.height = els.video.videoHeight;
    return true;
  }

  function stopCamera() {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
    els.video.style.display = "none";
    els.video.srcObject = null;
    els.placeholder.style.display = "flex";
  }

  // ---- target picking: shuffle-bag random ----
  // Every item in the pool is served exactly once before any item repeats,
  // and the order is reshuffled each time the bag empties — this reads as
  // "properly random" instead of the noticeable looping pure Math.random()
  // can produce on a small pool.
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function refillQueue() {
    const next = shuffle(pool);
    // avoid a repeat right across the reshuffle boundary
    if (previousClassName && next.length > 1 && next[0].className === previousClassName) {
      const swapIdx = 1 + Math.floor(Math.random() * (next.length - 1));
      [next[0], next[swapIdx]] = [next[swapIdx], next[0]];
    }
    shuffledQueue = next;
  }

  function pickNextTarget() {
    if (!shuffledQueue.length) refillQueue();
    const next = shuffledQueue.shift();
    previousClassName = next.className;
    currentItem = next;
    renderTarget();
  }

  function renderTarget() {
    if (!currentItem) return;
    els.targetEmoji.textContent = currentItem.emoji;
    els.targetName.textContent = I18N.current === "en" ? currentItem.labelEn : currentItem.labelTh;
  }

  // ---- timer ----
  function startTimer(durationSec) {
    timeLeft = durationSec;
    renderTimer();
    timerId = setInterval(() => {
      timeLeft -= 1;
      renderTimer();
      if (timeLeft <= 0) endGame();
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerId);
    timerId = null;
  }

  function renderTimer() {
    const m = Math.floor(Math.max(0, timeLeft) / 60);
    const s = Math.max(0, timeLeft) % 60;
    els.timerPill.textContent = `${m}:${String(s).padStart(2, "0")}`;
    els.timerPill.classList.remove("warn", "danger");
    if (timeLeft <= 5) els.timerPill.classList.add("danger");
    else if (timeLeft <= 15) els.timerPill.classList.add("warn");
  }

  // ---- scan loop (camera only, continuous) ----
  function startScanLoop() {
    scanning = true;
    els.scanIndicator.classList.add("show");
    scheduleNextScan(0);
  }

  function stopScanLoop() {
    scanning = false;
    els.scanIndicator.classList.remove("show");
  }

  function scheduleNextScan(delay) {
    if (!scanning) return;
    setTimeout(runScanFrame, delay);
  }

  async function runScanFrame() {
    if (!scanning) return;
    if (paused || scanBusy) return scheduleNextScan(SCAN_INTERVAL_MS);
    if (!detector || !detector.session) return;
    scanBusy = true;
    try {
      const detections = await detector.detect(els.video, els.video.videoWidth, els.video.videoHeight);
      if (!scanning) return;
      drawBoxes(detections);
      renderDetectionList(detections);

      const match = currentItem
        ? detections.some((d) => d.label === currentItem.className && d.score >= MODEL_CONFIG.scoreThreshold)
        : false;
      if (match) celebrateFound();
    } catch (err) {
      console.error(err);
    } finally {
      scanBusy = false;
      if (!paused) scheduleNextScan(SCAN_INTERVAL_MS);
    }
  }

  function clearOverlay() {
    const ctx = els.overlay.getContext("2d");
    ctx.clearRect(0, 0, els.overlay.width, els.overlay.height);
  }

  function drawBoxes(detections) {
    const ctx = els.overlay.getContext("2d");
    clearOverlay();
    ctx.lineWidth = Math.max(2, els.overlay.width / 240);
    ctx.font = `${Math.max(14, els.overlay.width / 40)}px "JetBrains Mono", monospace`;
    ctx.textBaseline = "top";
    detections.forEach((d) => {
      const isMatch = currentItem && d.label === currentItem.className;
      ctx.strokeStyle = isMatch ? "#4c9a72" : "#33635a";
      ctx.strokeRect(d.x1, d.y1, d.x2 - d.x1, d.y2 - d.y1);
      const text = `${d.label} ${(d.score * 100).toFixed(0)}%`;
      const textW = ctx.measureText(text).width + 10;
      ctx.fillStyle = isMatch ? "#4c9a72" : "#33635a";
      ctx.fillRect(d.x1, Math.max(0, d.y1 - 22), textW, 22);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(text, d.x1 + 5, Math.max(0, d.y1 - 20));
    });
  }

  function renderDetectionList(detections) {
    els.detectionList.innerHTML = "";
    if (!detections.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = I18N.t("detections_empty");
      els.detectionList.appendChild(li);
      return;
    }
    detections.forEach((d) => {
      const li = document.createElement("li");
      const isMatch = currentItem && d.label === currentItem.className;
      li.className = isMatch ? "match" : "";
      li.innerHTML = `<span>${d.label}</span><span>${(d.score * 100).toFixed(0)}%</span>`;
      els.detectionList.appendChild(li);
    });
  }

  // ---- found / skip ----
  function celebrateFound() {
    paused = true;
    els.scanIndicator.classList.remove("show");
    score += 1;
    els.scoreValue.textContent = score;
    foundLog.push(currentItem);
    els.foundLabel.textContent = `${currentItem.emoji} ${I18N.current === "en" ? currentItem.labelEn : currentItem.labelTh}`;
    els.foundOverlay.classList.add("show");
    setTimeout(() => {
      els.foundOverlay.classList.remove("show");
      paused = false;
      clearOverlay();
      if (!playing) return;
      pickNextTarget();
      els.scanIndicator.classList.add("show");
      if (scanning) scheduleNextScan(150);
    }, FOUND_PAUSE_MS);
  }

  function skipCurrent() {
    if (!playing || paused) return;
    skipCount += 1;
    showToast(I18N.t("arcade_skipped_toast"), "success");
    pickNextTarget();
    clearOverlay();
  }

  // ---- gear-check + countdown, then play ----
  function openReadyModal(duration) {
    if (!pool.length) return;
    pendingDuration = duration;
    els.startModal.classList.remove("show");
    els.readyModal.classList.add("show");
  }

  function cancelReady() {
    els.readyModal.classList.remove("show");
    els.startModal.classList.add("show");
    pendingDuration = null;
  }

  async function confirmReady() {
    els.readyModal.classList.remove("show");
    const ok = await startCamera();
    if (!ok) {
      els.startModal.classList.add("show");
      return;
    }
    runCountdown(pendingDuration);
  }

  function runCountdown(durationSec) {
    let n = COUNTDOWN_START;
    els.countdownOverlay.classList.add("show");

    const tick = () => {
      const isGo = n <= 0;
      els.countdownNumber.textContent = isGo ? I18N.t("countdown_go") : String(n);
      els.countdownLabel.textContent = isGo ? "" : I18N.t("countdown_get_ready");
      // retrigger the pop animation on every tick
      els.countdownNumber.classList.remove("pop");
      void els.countdownNumber.offsetWidth; // force reflow
      els.countdownNumber.classList.add("pop");

      if (isGo) {
        countdownTimeoutId = setTimeout(() => {
          els.countdownOverlay.classList.remove("show");
          beginPlay(durationSec);
        }, 550);
        return;
      }
      n -= 1;
      countdownTimeoutId = setTimeout(tick, 1000);
    };
    tick();
  }

  function beginPlay(durationSec) {
    score = 0;
    skipCount = 0;
    foundLog = [];
    previousClassName = null;
    shuffledQueue = [];
    els.scoreValue.textContent = "0";

    playing = true;
    pickNextTarget();
    startTimer(durationSec);
    startScanLoop();
  }

  // ---- game lifecycle ----
  function endGame() {
    playing = false;
    stopTimer();
    stopScanLoop();
    stopCamera();
    clearOverlay();
    renderGameover();
    els.gameoverModal.classList.add("show");
  }

  function renderGameover() {
    els.finalScore.textContent = String(score);
    els.foundChips.innerHTML = "";
    if (!foundLog.length) {
      const p = document.createElement("p");
      p.className = "found-chips-empty";
      p.textContent = I18N.t("arcade_gameover_empty");
      els.foundChips.appendChild(p);
      return;
    }
    foundLog.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "found-chip";
      chip.innerHTML = `<span>${item.emoji}</span><span>${I18N.current === "en" ? item.labelEn : item.labelTh}</span>`;
      els.foundChips.appendChild(chip);
    });
  }

  function resetToStart() {
    els.gameoverModal.classList.remove("show");
    els.startModal.classList.add("show");
  }

  // ---- upload-from-device: pick a photo, crop/zoom it, then run one
  //      detection pass against it — a second way to submit a find
  //      alongside the live camera scan ----
  function openUploadPicker() {
    if (!playing) {
      showToast(I18N.t("camera_placeholder"), "error");
      return;
    }
    els.uploadInput.value = "";
    els.uploadInput.click();
  }

  function onUploadFileChosen(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => openCropModal(img);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function openCropModal(img) {
    cropImage = img;
    els.cropperCanvas.width = CROP_CANVAS_W;
    els.cropperCanvas.height = CROP_CANVAS_H;
    // "cover" fit: smallest scale that fills the crop frame entirely
    cropBaseScale = Math.max(CROP_CANVAS_W / img.width, CROP_CANVAS_H / img.height);
    cropScale = cropBaseScale;
    cropOffsetX = 0;
    cropOffsetY = 0;
    els.zoomSlider.value = "100";
    drawCropper();
    els.cropModal.classList.add("show");
  }

  function closeCropModal() {
    els.cropModal.classList.remove("show");
    cropImage = null;
  }

  function clampCropOffsets() {
    if (!cropImage) return;
    const drawnW = cropImage.width * cropScale;
    const drawnH = cropImage.height * cropScale;
    const maxX = Math.max(0, (drawnW - CROP_CANVAS_W) / 2);
    const maxY = Math.max(0, (drawnH - CROP_CANVAS_H) / 2);
    cropOffsetX = Math.max(-maxX, Math.min(maxX, cropOffsetX));
    cropOffsetY = Math.max(-maxY, Math.min(maxY, cropOffsetY));
  }

  function drawCropper() {
    if (!cropImage) return;
    clampCropOffsets();
    const ctx = els.cropperCanvas.getContext("2d");
    ctx.clearRect(0, 0, CROP_CANVAS_W, CROP_CANVAS_H);
    const drawnW = cropImage.width * cropScale;
    const drawnH = cropImage.height * cropScale;
    const x = (CROP_CANVAS_W - drawnW) / 2 + cropOffsetX;
    const y = (CROP_CANVAS_H - drawnH) / 2 + cropOffsetY;
    ctx.drawImage(cropImage, x, y, drawnW, drawnH);
  }

  function onZoomChange() {
    const pct = parseInt(els.zoomSlider.value, 10) || 100;
    cropScale = cropBaseScale * (pct / 100);
    drawCropper();
  }

  function cropPointerPos(e) {
    const rect = els.cropperWrap.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (CROP_CANVAS_W / rect.width),
      y: (e.clientY - rect.top) * (CROP_CANVAS_H / rect.height),
    };
  }

  function onCropPointerDown(e) {
    if (!cropImage) return;
    cropDragging = true;
    const p = cropPointerPos(e);
    cropDragStart = { x: p.x, y: p.y, offX: cropOffsetX, offY: cropOffsetY };
    els.cropperWrap.setPointerCapture && els.cropperWrap.setPointerCapture(e.pointerId);
  }

  function onCropPointerMove(e) {
    if (!cropDragging || !cropImage) return;
    const p = cropPointerPos(e);
    cropOffsetX = cropDragStart.offX + (p.x - cropDragStart.x);
    cropOffsetY = cropDragStart.offY + (p.y - cropDragStart.y);
    drawCropper();
  }

  function onCropPointerUp() {
    cropDragging = false;
  }

  async function confirmCropAndDetect() {
    if (!detector || !detector.session || !cropImage) {
      closeCropModal();
      return;
    }
    const canvas = els.cropperCanvas;
    closeCropModal();
    try {
      const detections = await detector.detect(canvas, canvas.width, canvas.height);
      const match = currentItem
        ? detections.some((d) => d.label === currentItem.className && d.score >= MODEL_CONFIG.scoreThreshold)
        : false;
      if (match) {
        celebrateFound();
      } else {
        showToast(I18N.t("upload_miss_toast"), "error");
      }
    } catch (err) {
      console.error(err);
    }
  }

  function bindEvents() {
    els.durationBtns.forEach((btn) => {
      btn.addEventListener("click", () => openReadyModal(parseInt(btn.dataset.duration, 10)));
    });
    els.btnReadyConfirm.addEventListener("click", confirmReady);
    els.btnReadyCancel.addEventListener("click", cancelReady);

    els.btnSkip.addEventListener("click", skipCurrent);
    els.btnPlayAgain.addEventListener("click", resetToStart);

    els.btnUpload.addEventListener("click", openUploadPicker);
    els.uploadInput.addEventListener("change", onUploadFileChosen);

    els.zoomSlider.addEventListener("input", onZoomChange);
    els.cropperWrap.addEventListener("pointerdown", onCropPointerDown);
    els.cropperWrap.addEventListener("pointermove", onCropPointerMove);
    window.addEventListener("pointerup", onCropPointerUp);
    els.btnCropConfirm.addEventListener("click", confirmCropAndDetect);
    els.btnCropCancel.addEventListener("click", closeCropModal);

    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.addEventListener("click", () =>
        setTimeout(() => {
          renderTarget();
          if (els.gameoverModal.classList.contains("show")) renderGameover();
        }, 0)
      );
    });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    cacheEls();
    bindEvents();
    els.startModal.classList.add("show");
    await initDetector();
  });

  window.addEventListener("beforeunload", () => {
    clearTimeout(countdownTimeoutId);
    stopTimer();
    stopScanLoop();
    stopCamera();
  });
})();
