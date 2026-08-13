/* =========================================================
   OBJECT HUNT — i18n
   Simple data-i18n dictionary swap. Add a `data-i18n="key"`
   attribute to any element's text, or `data-i18n-placeholder`
   / `data-i18n-html` where needed.
   ========================================================= */

const DICT = {
  th: {
    nav_home: "หน้าแรก",
    nav_login: "เข้าสู่ระบบ",
    nav_register: "สมัครสมาชิก",
    nav_logout: "ออกจากระบบ",
    nav_try: "ลองเล่นเลย",

    hero_eyebrow: "เกมฝึกจำสิ่งของสำหรับเด็ก",
    hero_title_1: "ตามล่าหา",
    hero_title_2: "สิ่งของ",
    hero_lead: "เกมที่ชวนเด็กๆ หยิบกล้องขึ้นมาส่อง แล้วตามหาสิ่งของในชีวิตประจำวัน อย่างปากกา ดินสอ หรือยางลบ ระบบจะตรวจจับด้วย AI แล้วบอกทันทีว่าถูกหรือผิด",
    hero_cta_primary: "ทดลองเล่นเลย",
    hero_cta_secondary: "ดูวิธีเล่น",
    hero_readout: "กำลังสแกน…",

    steps_eyebrow: "วิธีเล่น",
    steps_title: "แค่ 3 ขั้นตอนก็เริ่มล่าได้",
    step1_title: "เลือกโหมด",
    step1_body: "เลือกสิ่งของที่อยากตามหา เช่น ปากกา ดินสอ หรือไม้บรรทัด",
    step2_title: "เปิดกล้องหรืออัปโหลดรูป",
    step2_body: "ส่องกล้องไปที่สิ่งของจริง หรือจะอัปโหลดรูปภาพแทนก็ได้",
    step3_title: "รู้ผลทันที",
    step3_body: "ระบบตรวจจับวัตถุจะบอกทันทีว่าใช่สิ่งของที่ตามหาหรือไม่",

    items_eyebrow: "สิ่งของในเกม",
    items_title: "ของใช้ใกล้ตัวที่เด็กๆ ควรรู้จัก",

    cta_title: "พร้อมออกล่าแล้วหรือยัง?",
    cta_body: "ทดลองเล่นได้เลยแบบไม่ต้องสมัครสมาชิก หรือสมัครเพื่อบันทึกความคืบหน้าของคุณ",
    cta_guest: "เล่นแบบผู้เยี่ยมชม",
    cta_register: "สมัครสมาชิกฟรี",

    intro_sub: "กำลังเตรียมเกม…",
    theme_toggle_label: "สลับธีมสว่าง/มืด",

    about_eyebrow: "เกี่ยวกับโปรเจกต์",
    about_title: "Object Hunt คืออะไร",
    about_lead: "Object Hunt เป็นเกมเพื่อการศึกษาที่ช่วยฝึกให้เด็กๆ จดจำและเรียกชื่อสิ่งของเครื่องใช้ในชีวิตประจำวันได้อย่างสนุกสนาน ผ่านการตามล่าหาสิ่งของด้วยกล้องจริง",
    about_mission_title: "พันธกิจ",
    about_mission_body: "เราเชื่อว่าการเรียนรู้ที่ดีที่สุดเกิดจากการลงมือทำ Object Hunt จึงออกแบบให้เด็กๆ ได้ลุกจากหน้าจอ หยิบสิ่งของรอบตัวมาส่องกล้อง แทนที่จะแค่กดเลือกคำตอบบนหน้าจอ",
    about_tech_title: "เบื้องหลังการทำงาน",
    about_tech_body: "เมื่อเด็กๆ ส่องกล้องหรืออัปโหลดรูปภาพ ระบบตรวจจับวัตถุ (Object Detection) จะประมวลผลภาพและเปรียบเทียบกับสิ่งของในโหมดที่เลือกไว้ ทำงานอยู่บนเบราว์เซอร์โดยตรง จึงเล่นได้ทันทีโดยไม่ต้องติดตั้งโปรแกรมเพิ่มเติม",
    about_audience_title: "เหมาะกับใคร",
    about_audience_body: "เหมาะสำหรับเด็กวัยอนุบาลถึงประถมต้น รวมถึงคุณครูและผู้ปกครองที่ต้องการกิจกรรมเสริมทักษะคำศัพท์และการสังเกต",

    login_title: "เข้าสู่ระบบ",
    login_lead: "ยินดีต้อนรับกลับมาล่าสิ่งของอีกครั้ง",
    label_email: "อีเมล",
    label_password: "รหัสผ่าน",
    login_submit: "เข้าสู่ระบบ",
    login_no_account: "ยังไม่มีบัญชี?",
    login_register_link: "สมัครสมาชิก",
    err_email: "กรุณากรอกอีเมลให้ถูกต้อง",
    err_password: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร",
    err_login_fail: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
    toast_login_success: "เข้าสู่ระบบสำเร็จ ยินดีต้อนรับ!",

    register_title: "สมัครสมาชิก",
    register_lead: "สร้างบัญชีเพื่อบันทึกความคืบหน้าการล่าของคุณ",
    label_name: "ชื่อเล่น",
    label_confirm: "ยืนยันรหัสผ่าน",
    register_submit: "สมัครสมาชิก",
    register_has_account: "มีบัญชีอยู่แล้ว?",
    register_login_link: "เข้าสู่ระบบ",
    err_name: "กรุณากรอกชื่อเล่น",
    err_confirm: "รหัสผ่านไม่ตรงกัน",
    err_email_exists: "อีเมลนี้ถูกใช้สมัครแล้ว",
    toast_register_success: "สมัครสมาชิกสำเร็จ! กำลังพาไปเข้าสู่ระบบ…",


    toast_logout: "ออกจากระบบแล้ว",


    camera_placeholder: "กดเปิดกล้อง หรืออัปโหลดรูปภาพเพื่อเริ่มล่า",
    camera_denied: "เปิดกล้องไม่สำเร็จ ลองอนุญาตการใช้กล้อง หรืออัปโหลดรูปภาพแทน",
    detections_title: "สิ่งที่ตรวจพบ",
    detections_empty: "ยังไม่พบวัตถุ",
    scan_live: "กำลังสแกนหา…",
    found_resume: "กำลังเตรียมล่าต่อ…",
    score_label: "คะแนน",

    arcade_eyebrow: "โหมดทดลอง",
    arcade_title: "พร้อมล่าสิ่งของหรือยัง?",
    arcade_lead: "ระบบจะสุ่มโจทย์สิ่งของให้ตามล่าไปเรื่อยๆ เจอถูกได้แต้ม ถ้าหายากกดข้ามได้เลย เลือกเวลาเล่นแล้วเริ่มได้ทันที",

    ready_eyebrow: "เช็คความพร้อม",
    ready_title: "เตรียมอุปกรณ์พร้อมแล้วหรือยัง?",
    ready_body: "อีกไม่กี่วินาทีจะเริ่มนับถอยหลัง ลองเช็คตามนี้ก่อนออกล่า",
    ready_check1: "เตรียมอนุญาตให้เว็บไซต์ใช้กล้อง (จะมีป๊อปอัปขอสิทธิ์)",
    ready_check2: "อยู่ในที่ที่มีของให้ตามหารอบตัว แสงสว่างเพียงพอ",
    ready_confirm: "พร้อมแล้ว เริ่มนับถอยหลัง",
    ready_cancel: "ยังไม่พร้อม",
    countdown_get_ready: "เตรียมตัว…",
    countdown_go: "ล่าเลย!",

    arcade_upload_btn: "อัปโหลดรูปภาพ",
    crop_eyebrow: "ก่อนส่งรูป",
    crop_title: "ปรับรูปให้พอดีก่อนส่ง",
    crop_lead: "ลากรูปเพื่อจัดตำแหน่ง และเลื่อนแถบด้านล่างเพื่อซูมเข้า-ออก ให้สิ่งของอยู่ในกรอบชัดเจน",
    crop_zoom_label: "ซูม",
    crop_confirm: "ยืนยันส่งรูป",
    crop_cancel: "ยกเลิก",
    upload_hit_toast: "เจอแล้ว! นับคะแนนให้เรียบร้อย",
    upload_miss_toast: "ยังไม่เจอสิ่งที่ตามหาในรูปนี้ ลองรูปอื่นดูนะ",

    arcade_pick_duration: "เลือกเวลาเล่น",
    arcade_duration_unit: "วินาที",
    arcade_model_loading: "กำลังเตรียมระบบ AI…",
    arcade_model_ready: "ระบบพร้อมแล้ว เลือกเวลาเล่นได้เลย",
    arcade_model_error: "โหลดโมเดลไม่สำเร็จ ลองรีเฟรชหน้าเว็บอีกครั้ง",
    arcade_find_prompt: "หาสิ่งนี้ให้เจอ",
    arcade_skip: "ข้ามข้อนี้",
    arcade_skipped_toast: "ข้ามแล้ว โจทย์ต่อไป!",
    arcade_empty_pool: "โหมดนี้ยังไม่มีสิ่งของให้ล่า ลองใช้โมเดล YOLOv8n สำเร็จรูปดูก่อนนะ",
    arcade_gameover_eyebrow: "หมดเวลา!",
    arcade_gameover_title: "สรุปผลการล่า",
    arcade_gameover_score: "เจอทั้งหมด",
    arcade_gameover_items: "รายการที่ล่าเจอ",
    arcade_gameover_empty: "รอบนี้ยังไม่เจอเลย ลองอีกครั้งนะ!",
    arcade_play_again: "เล่นอีกครั้ง",
    arcade_back_home: "กลับหน้าแรก",
    howto_close: "เข้าใจแล้ว เริ่มเลย",
  },

  en: {
    nav_home: "Home",
    nav_login: "Login",
    nav_register: "Register",
    nav_logout: "Log out",
    nav_try: "Try demo",

    hero_eyebrow: "An object-recognition game for kids",
    hero_title_1: "Object",
    hero_title_2: "Hunt",
    hero_lead: "A game that gets kids to pick up a camera and hunt for everyday objects — a pen, a pencil, an eraser. AI checks the shot and tells them right away if they found it.",
    hero_cta_primary: "Try it now",
    hero_cta_secondary: "See how it works",
    hero_readout: "scanning…",

    steps_eyebrow: "How to play",
    steps_title: "Three steps and you're hunting",
    step1_title: "Pick a mode",
    step1_body: "Choose the object to hunt for — a pen, a pencil, a ruler.",
    step2_title: "Open your camera or upload a photo",
    step2_body: "Point your camera at the real object, or upload a picture instead.",
    step3_title: "Get an instant result",
    step3_body: "Object detection tells you right away whether you found the right thing.",

    items_eyebrow: "In the game",
    items_title: "Everyday objects every kid should know",

    cta_title: "Ready to start hunting?",
    cta_body: "Jump in as a guest with no sign-up, or register to save your progress.",
    cta_guest: "Play as guest",
    cta_register: "Create a free account",

    intro_sub: "Loading the game…",
    theme_toggle_label: "Toggle light/dark theme",

    about_eyebrow: "About the project",
    about_title: "What is Object Hunt?",
    about_lead: "Object Hunt is an educational game that helps children recognize and name everyday objects in a fun way — by hunting for them with a real camera.",
    about_mission_title: "Mission",
    about_mission_body: "We believe the best learning happens by doing. Object Hunt gets kids away from tapping answers on a screen, and instead sends them looking for real objects around them.",
    about_tech_title: "How it works behind the scenes",
    about_tech_body: "When a child points the camera or uploads a photo, an on-device object-detection model processes the image and checks it against the object for the selected mode. It all runs right in the browser, so there's nothing to install.",
    about_audience_title: "Who it's for",
    about_audience_body: "Designed for kindergarten through early primary kids, and useful for teachers and parents looking for a hands-on vocabulary and observation activity.",

    login_title: "Log in",
    login_lead: "Welcome back — ready to hunt again?",
    label_email: "Email",
    label_password: "Password",
    login_submit: "Log in",
    login_no_account: "Don't have an account?",
    login_register_link: "Register",
    err_email: "Please enter a valid email",
    err_password: "Password must be at least 6 characters",
    err_login_fail: "Incorrect email or password",
    toast_login_success: "Logged in — welcome back!",

    register_title: "Register",
    register_lead: "Create an account to save your hunting progress",
    label_name: "Nickname",
    label_confirm: "Confirm password",
    register_submit: "Create account",
    register_has_account: "Already have an account?",
    register_login_link: "Log in",
    err_name: "Please enter a nickname",
    err_confirm: "Passwords don't match",
    err_email_exists: "That email is already registered",
    toast_register_success: "Account created! Logging you in…",


    toast_logout: "Logged out",


    camera_placeholder: "Turn on your camera, or upload a photo to start hunting",
    camera_denied: "Couldn't access the camera. Allow camera access, or upload a photo instead.",
    detections_title: "Detected",
    detections_empty: "Nothing detected yet",
    scan_live: "Scanning for…",
    found_resume: "Resuming the hunt…",
    score_label: "Score",

    arcade_eyebrow: "Trial mode",
    arcade_title: "Ready to hunt?",
    arcade_lead: "We'll throw random objects at you to find — score a point for each one, or skip if it's too hard to find. Pick a time and jump right in.",

    ready_eyebrow: "Gear check",
    ready_title: "Got your gear ready?",
    ready_body: "The countdown starts in a moment — quick check before you head out.",
    ready_check1: "Be ready to allow camera access (a permission prompt will appear)",
    ready_check2: "You're somewhere with objects to find, and good lighting",
    ready_confirm: "Ready — start the countdown",
    ready_cancel: "Not yet",
    countdown_get_ready: "Get ready…",
    countdown_go: "Go hunt!",

    arcade_upload_btn: "Upload a photo",
    crop_eyebrow: "Before you send it",
    crop_title: "Fit the photo before sending",
    crop_lead: "Drag the photo to reposition it, and use the slider below to zoom in or out until the object sits clearly in frame.",
    crop_zoom_label: "Zoom",
    crop_confirm: "Confirm & send",
    crop_cancel: "Cancel",
    upload_hit_toast: "Found it! Point scored.",
    upload_miss_toast: "Couldn't find the target in that photo — try another.",

    arcade_pick_duration: "Pick a round length",
    arcade_duration_unit: "sec",
    arcade_model_loading: "Getting the AI ready…",
    arcade_model_ready: "Ready — pick a round length to start",
    arcade_model_error: "Couldn't load the model. Try refreshing the page.",
    arcade_find_prompt: "Find this",
    arcade_skip: "Skip",
    arcade_skipped_toast: "Skipped — next one!",
    arcade_empty_pool: "This mode has no huntable items right now — try the stock YOLOv8n model.",
    arcade_gameover_eyebrow: "Time's up!",
    arcade_gameover_title: "Hunt summary",
    arcade_gameover_score: "Total found",
    arcade_gameover_items: "What you found",
    arcade_gameover_empty: "No finds this round — give it another go!",
    arcade_play_again: "Play again",
    arcade_back_home: "Back to home",
    howto_close: "Got it, let's play",
  },
};

const I18N = {
  current: localStorage.getItem("oh_lang") || "th",

  t(key) {
    return (DICT[this.current] && DICT[this.current][key]) || key;
  },

  setLang(lang) {
    if (!DICT[lang]) return;
    this.current = lang;
    localStorage.setItem("oh_lang", lang);
    document.documentElement.lang = lang;
    this.apply();
  },

  apply() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = this.t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", this.t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === this.current);
    });
  },

  init() {
    document.documentElement.lang = this.current;
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => this.setLang(btn.dataset.lang));
    });
    this.apply();
  },
};

document.addEventListener("DOMContentLoaded", () => I18N.init());
