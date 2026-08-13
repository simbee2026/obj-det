# วางไฟล์โมเดล .onnx ที่นี่

โฟลเดอร์นี้ไม่มีไฟล์โมเดลมาให้ (ไฟล์ binary ไม่ควรอยู่ใน source control และมีขนาดหลาย MB)
ต้องสร้างเองตามขั้นตอนด้านล่าง แล้ววางไฟล์ `.onnx` ไว้ตรงนี้

## ตัวเลือกที่ 1 — ทดสอบระบบทันทีด้วยโมเดล COCO สำเร็จรูป

ใช้ทดสอบว่ากล้อง/อัปโหลด/ตรวจจับ/แสดงผลทำงานครบวงจรหรือไม่
รู้จักแค่ "book" ในบรรดา 7 โหมดของเรา (ตรงกับโหมด "หนังสือ" และ "สมุด")

บนเครื่องที่มี Python (ไม่ต้องใช้ในเว็บ ใช้แค่ export ไฟล์):

```bash
pip install ultralytics
yolo export model=yolov8n.pt format=onnx opset=12
```

จะได้ไฟล์ `yolov8n.onnx` — ก็อปมาวางที่ `assets/models/yolov8n.onnx`
(path นี้ตรงกับค่า default ใน `js/config.js` อยู่แล้ว ไม่ต้องแก้อะไรเพิ่ม)

## ตัวเลือกที่ 2 — เทรนโมเดลของตัวเอง (แนะนำสำหรับใช้แข่งขันจริง)

เพื่อให้รู้จักปากกา ดินสอ ยางลบ ไม้บรรทัด กระดาษ สมุด หนังสือ ได้ถูกต้อง ต้อง fine-tune เอง:

1. **เก็บรูป**: ถ่ายรูปของแต่ละอย่าง ~100–200 รูปต่อคลาส หลายมุม หลายพื้นหลัง หลายแสง
   (หรือโหลดรูปเสริมจาก [Roboflow Universe](https://universe.roboflow.com/))
2. **ติด label**: ใช้ [Roboflow](https://roboflow.com/) หรือ [LabelImg](https://github.com/HumanSignal/labelImg)
   วาดกรอบ + ตั้งชื่อคลาส 7 อย่าง แล้ว export เป็นฟอร์แมต YOLOv8
3. **เทรนบน Google Colab** (ฟรี, มี GPU):
   ```python
   from ultralytics import YOLO
   model = YOLO("yolov8n.pt")
   model.train(data="data.yaml", epochs=80, imgsz=640)
   model.export(format="onnx", opset=12)
   ```
4. ก็อป `best.onnx` มาไว้ที่ `assets/models/object-hunt.onnx`
5. แก้ `js/config.js` สองบรรทัด:
   ```js
   url: "assets/models/object-hunt.onnx",
   classNames: ["pen", "pencil", "eraser", "ruler", "paper", "notebook", "book"],
   ```
   (ลำดับชื่อคลาสต้องตรงกับลำดับตอนเทรนเป๊ะๆ — ปกติจะเรียงตามที่กำหนดใน `data.yaml`)

แค่นั้นเลย ไม่ต้องแก้โค้ดไฟล์อื่น ระบบทั้งหมด (`js/detector.js`, `js/hunt.js`, `game.html`) อ่านค่าจาก
`MODEL_CONFIG` และ `GAME_MODES` ใน `config.js` โดยอัตโนมัติ
