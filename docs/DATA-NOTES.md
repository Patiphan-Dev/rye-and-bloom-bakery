# Data notes — ที่มาของราคาและข้อมูลสมมติ (ตรวจ 21 พ.ย. 2569)

ข้อมูลธุรกิจทั้งหมดเป็นข้อมูลสมมติ (ชื่อร้าน ที่อยู่ เบอร์ LINE ทีม รีวิว) แต่ราคาตั้งให้อยู่ในช่วงตลาดจริงของร้านเบเกอรี่คราฟต์/โฮมเมดในกรุงเทพฯ

## ข้อมูลติดต่อ (แก้ที่เดียว: `src/lib/mock-data/store-info.ts`)
- โทร 092-418-7735 · LINE @ryeandbloom · IG/FB ryeandbloom.bakery (สมมติ)
- ที่อยู่สมมติ: 18/3 ซอยพหลโยธิน 7 (อารีย์) แขวงพญาไท เขตพญาไท กทม. 10400
- เปิด อ.-ศ. 07:30-18:00, ส.-อา. 07:00-18:00, ปิดวันจันทร์
- อีเมลคงเป็นอีเมลผู้พัฒนาเดิม (patiphan.dev@gmail.com) ตาม brief

## ราคาอ้างอิง
| สินค้า | ราคาที่ตั้ง | อ้างอิงตลาด |
|---|---|---|
| ซาวร์โดว์ 600-650 ก. | 220-240 | ร้านขายผ่าน LINE: country batard 650 ก. 200 บาท; ร้านใน The Standard รวม 11 ร้านซาวร์โดว์ ขายทั้งก้อน 250 บาท |
| ครัวซองต์เนย | 75 | Kenn's 65, Eric Kayser / James Boulangerie 85 (Thai PBS World, Coconuts, BK Magazine) |
| แปง โอ ช็อกโกลา | 85 | ครัวซองต์ช็อกโกแลตร้านคราฟต์ 70-85 |
| เค้ก 1 ปอนด์ | 520-620 | Wongnai: ร้านทั่วไป 350-490, ร้านคราฟต์ (เช่น 154 Bakery) 510-580 ต่อ 1 ปอนด์ |
| เค้ก 2 ปอนด์ | +460 ถึง +520 | ประมาณ 1.85-1.9 เท่าของ 1 ปอนด์ ตามแนวปฏิบัติร้านทั่วไป |
| คุกกี้ชิ้นใหญ่ 90 ก. | 65-75 | ซาวร์โดว์จิ๋ว/ขนมชิ้นเล็กร้านคราฟต์ 65-75 (Wongnai) |
| โดนัท / คัพเค้ก | 45-75 | ระดับเดียวกับเพสตรี้ชิ้นเล็กในตลาด |

## ค่าส่ง (`src/lib/mock-data/delivery.ts`)
- อ้างอิง: GrabExpress ส่งทันทีเริ่ม 36 บาท (grab.com/th/express-socialseller); Lalamove มอเตอร์ไซค์คิดค่าเริ่มต้น + ต่อกิโลเมตร ราคาจริงดูในแอป (lalamove.com/thailand/bangkok/en/pricing)
- ตั้งเป็นโซนแบบเหมาเพื่อให้อ่านง่าย: ≤5 กม. 60 / 5-10 กม. 90 / 10-15 กม. 140 บาท ส่งวันละ 2 รอบ นอกโซนเรียก Lalamove ตามจริง

## โปรโมชัน/คูปอง (`src/lib/mock-data/coupons.ts`)
- คูปองเป็นแหล่งข้อมูลเดียวของเงื่อนไขและวันหมดอายุ หน้าโปรโมชันดึงจากคูปอง
- รองรับ ลด % (มีเพดาน) / ลดเป็นบาท / หักค่าส่ง และจำกัดเฉพาะหมวดสินค้าได้
- "วันนี้" ของข้อมูลจำลองอยู่ที่ `src/lib/mock-data/mock-clock.ts` (20 พ.ย. 2569) เปลี่ยนที่เดียวเพื่อเลื่อนทั้งชุด

## แหล่งอ้างอิง
- https://thestandard.co/life/11-sourdough-shop/
- https://page.line.me/bso3541h/showcase/709557786608710
- https://www.thaipbsworld.com/?p=267733
- https://coconuts.co/bangkok/food-drink/bangkok-foodies-new-craze-plain-and-simple-croissants-here-are-11-spots-to-grabem
- https://www.wongnai.com/delivery/businesses/2288113Hc/order (ตัวอย่างหน้าเมนูเค้กปอนด์บน Wongnai)
- https://www.grab.com/th/express-socialseller/
- https://www.lalamove.com/thailand/bangkok/en/pricing
