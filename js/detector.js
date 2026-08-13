/* =========================================================
   OBJECT HUNT — in-browser YOLOv8 detector
   No server. Model runs via onnxruntime-web (WASM backend).
   Expects a standard ultralytics `model.export(format="onnx")`
   output: input [1,3,H,W] float32 RGB 0-1, output [1, 4+nc, N].
   ========================================================= */

class ObjectDetector {
  constructor({ url, classNames, inputSize = 640, scoreThreshold = 0.45, iouThreshold = 0.45 }) {
    this.url = url;
    this.classNames = classNames;
    this.inputSize = inputSize;
    this.scoreThreshold = scoreThreshold;
    this.iouThreshold = iouThreshold;
    this.session = null;
  }

  async load() {
    if (typeof ort === "undefined") {
      throw new Error("onnxruntime-web failed to load (check your network connection)");
    }
    ort.env.wasm.wasmPaths = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/";
    this.session = await ort.InferenceSession.create(this.url, {
      executionProviders: ["wasm"],
    });
  }

  // source: a <video> or <img> element already loaded/playing
  async detect(source, srcW, srcH) {
    if (!this.session) throw new Error("Model not loaded yet");
    const { canvas, scale, padX, padY } = this._letterbox(source, srcW, srcH);
    const tensor = this._toTensor(canvas);

    const inputName = this.session.inputNames[0];
    const outputName = this.session.outputNames[0];
    const feeds = { [inputName]: tensor };
    const results = await this.session.run(feeds);
    const output = results[outputName];

    return this._postprocess(output, scale, padX, padY, srcW, srcH);
  }

  _letterbox(source, srcW, srcH) {
    const size = this.inputSize;
    const scale = Math.min(size / srcW, size / srcH);
    const newW = Math.round(srcW * scale);
    const newH = Math.round(srcH * scale);
    const padX = Math.floor((size - newW) / 2);
    const padY = Math.floor((size - newH) / 2);

    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#727272";
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(source, 0, 0, srcW, srcH, padX, padY, newW, newH);

    return { canvas, scale, padX, padY };
  }

  _toTensor(canvas) {
    const size = this.inputSize;
    const ctx = canvas.getContext("2d");
    const imgData = ctx.getImageData(0, 0, size, size).data;
    const plane = size * size;
    const float32 = new Float32Array(plane * 3);

    for (let i = 0; i < plane; i++) {
      float32[i] = imgData[i * 4] / 255; // R plane
      float32[plane + i] = imgData[i * 4 + 1] / 255; // G plane
      float32[plane * 2 + i] = imgData[i * 4 + 2] / 255; // B plane
    }
    return new ort.Tensor("float32", float32, [1, 3, size, size]);
  }

  _postprocess(output, scale, padX, padY, srcW, srcH) {
    const data = output.data;
    const dims = output.dims; // [1, 4+nc, N]
    const numAttrs = dims[1];
    const numClasses = numAttrs - 4;
    const numBoxes = dims[2];
    const boxes = [];

    for (let i = 0; i < numBoxes; i++) {
      let maxScore = 0;
      let maxClass = -1;
      for (let c = 0; c < numClasses; c++) {
        const score = data[(4 + c) * numBoxes + i];
        if (score > maxScore) {
          maxScore = score;
          maxClass = c;
        }
      }
      if (maxScore < this.scoreThreshold) continue;

      const cx = data[i];
      const cy = data[numBoxes + i];
      const w = data[2 * numBoxes + i];
      const h = data[3 * numBoxes + i];

      let x1 = (cx - w / 2 - padX) / scale;
      let y1 = (cy - h / 2 - padY) / scale;
      let x2 = (cx + w / 2 - padX) / scale;
      let y2 = (cy + h / 2 - padY) / scale;

      x1 = Math.max(0, Math.min(srcW, x1));
      y1 = Math.max(0, Math.min(srcH, y1));
      x2 = Math.max(0, Math.min(srcW, x2));
      y2 = Math.max(0, Math.min(srcH, y2));
      if (x2 - x1 < 2 || y2 - y1 < 2) continue;

      boxes.push({
        x1, y1, x2, y2,
        score: maxScore,
        classIndex: maxClass,
        label: this.classNames[maxClass] || `class_${maxClass}`,
      });
    }

    return this._nms(boxes);
  }

  _nms(boxes) {
    boxes.sort((a, b) => b.score - a.score);
    const kept = [];
    const suppressed = new Array(boxes.length).fill(false);

    for (let i = 0; i < boxes.length; i++) {
      if (suppressed[i]) continue;
      kept.push(boxes[i]);
      for (let j = i + 1; j < boxes.length; j++) {
        if (suppressed[j] || boxes[i].classIndex !== boxes[j].classIndex) continue;
        if (this._iou(boxes[i], boxes[j]) > this.iouThreshold) suppressed[j] = true;
      }
    }
    return kept;
  }

  _iou(a, b) {
    const x1 = Math.max(a.x1, b.x1);
    const y1 = Math.max(a.y1, b.y1);
    const x2 = Math.min(a.x2, b.x2);
    const y2 = Math.min(a.y2, b.y2);
    const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
    const areaA = (a.x2 - a.x1) * (a.y2 - a.y1);
    const areaB = (b.x2 - b.x1) * (b.y2 - b.y1);
    return inter / (areaA + areaB - inter);
  }
}
