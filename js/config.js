/* =========================================================
   OBJECT HUNT — game + model config
   ========================================================= */

const MODEL_CONFIG = {
  // Path to the .onnx file. Not shipped in this repo (binaries
  // don't belong in source control) — export one yourself:
  //   from ultralytics import YOLO
  //   YOLO("yolov8n.pt").export(format="onnx")
  // then drop yolov8n.onnx here.
  url: "assets/models/yolov8n.onnx",

  // Class names, in the exact order the model was trained/exported
  // with. Defaults to the 80 pretrained COCO classes. If you ever
  // swap in a custom-trained model, update this list to match —
  // ARCADE_ITEMS below filters itself automatically against
  // whatever classes are listed here, no other code changes needed.
  classNames: COCO_CLASSES,

  inputSize: 640,
  scoreThreshold: 0.45,
  iouThreshold: 0.45,
};

/* =========================================================
   ARCADE MODE — timed, random-target scavenger hunt
   Uses whatever the currently-loaded model already knows, so it
   works today with the stock YOLOv8n/COCO model (no training
   needed). Curated down to items that are common, easy to find
   indoors, and safe for kids to go looking for — the full COCO
   list also includes things like "knife" or "wine glass" that
   were deliberately left out.
   Each item's className must match MODEL_CONFIG.classNames
   exactly; getArcadePool() filters to whatever the loaded model
   actually supports, so this keeps working automatically even
   after you swap in a custom-trained model later.
   ========================================================= */

const ARCADE_DURATIONS = [60, 120, 180]; // seconds

const ARCADE_ITEMS = [
  { className: "backpack", emoji: "🎒", labelTh: "เป้", labelEn: "Backpack" },
  { className: "umbrella", emoji: "☂️", labelTh: "ร่ม", labelEn: "Umbrella" },
  { className: "handbag", emoji: "👜", labelTh: "กระเป๋าถือ", labelEn: "Handbag" },
  { className: "suitcase", emoji: "🧳", labelTh: "กระเป๋าเดินทาง", labelEn: "Suitcase" },
  { className: "bottle", emoji: "🧴", labelTh: "ขวด", labelEn: "Bottle" },
  { className: "cup", emoji: "☕", labelTh: "แก้ว", labelEn: "Cup" },
  { className: "fork", emoji: "🍴", labelTh: "ส้อม", labelEn: "Fork" },
  { className: "spoon", emoji: "🥄", labelTh: "ช้อน", labelEn: "Spoon" },
  { className: "bowl", emoji: "🥣", labelTh: "ชาม", labelEn: "Bowl" },
  { className: "banana", emoji: "🍌", labelTh: "กล้วย", labelEn: "Banana" },
  { className: "apple", emoji: "🍎", labelTh: "แอปเปิ้ล", labelEn: "Apple" },
  { className: "orange", emoji: "🍊", labelTh: "ส้ม", labelEn: "Orange" },
  { className: "chair", emoji: "🪑", labelTh: "เก้าอี้", labelEn: "Chair" },
  { className: "couch", emoji: "🛋️", labelTh: "โซฟา", labelEn: "Couch" },
  { className: "potted plant", emoji: "🪴", labelTh: "ต้นไม้กระถาง", labelEn: "Potted plant" },
  { className: "bed", emoji: "🛏️", labelTh: "เตียง", labelEn: "Bed" },
  { className: "dining table", emoji: "🍽️", labelTh: "โต๊ะอาหาร", labelEn: "Dining table" },
  { className: "tv", emoji: "📺", labelTh: "โทรทัศน์", labelEn: "TV" },
  { className: "laptop", emoji: "💻", labelTh: "โน้ตบุ๊ก", labelEn: "Laptop" },
  { className: "mouse", emoji: "🖱️", labelTh: "เมาส์คอมพิวเตอร์", labelEn: "Mouse" },
  { className: "remote", emoji: "🕹️", labelTh: "รีโมท", labelEn: "Remote" },
  { className: "keyboard", emoji: "⌨️", labelTh: "คีย์บอร์ด", labelEn: "Keyboard" },
  { className: "cell phone", emoji: "📱", labelTh: "โทรศัพท์มือถือ", labelEn: "Cell phone" },
  { className: "book", emoji: "📖", labelTh: "หนังสือ", labelEn: "Book" },
  { className: "clock", emoji: "⏰", labelTh: "นาฬิกา", labelEn: "Clock" },
  { className: "vase", emoji: "🏺", labelTh: "แจกัน", labelEn: "Vase" },
  { className: "teddy bear", emoji: "🧸", labelTh: "ตุ๊กตาหมี", labelEn: "Teddy bear" },
  { className: "toothbrush", emoji: "🪥", labelTh: "แปรงสีฟัน", labelEn: "Toothbrush" },
  { className: "scissors", emoji: "✂️", labelTh: "กรรไกร", labelEn: "Scissors" },
  { className: "sports ball", emoji: "⚽", labelTh: "ลูกบอล", labelEn: "Ball" },
  { className: "kite", emoji: "🪁", labelTh: "ว่าว", labelEn: "Kite" },
  { className: "frisbee", emoji: "🥏", labelTh: "จานร่อน", labelEn: "Frisbee" },
  { className: "cat", emoji: "🐱", labelTh: "แมว", labelEn: "Cat" },
  { className: "dog", emoji: "🐶", labelTh: "หมา", labelEn: "Dog" },
  { className: "bicycle", emoji: "🚲", labelTh: "จักรยาน", labelEn: "Bicycle" },
];

// Only the items the currently-loaded model actually knows about.
function getArcadePool() {
  return ARCADE_ITEMS.filter((item) => MODEL_CONFIG.classNames.includes(item.className));
}
