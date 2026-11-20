/**
 * Single source of truth for the shop's identity and contact details.
 * Every page (header, footer, contact, floating buttons, FAQ) reads from here.
 */
const STORE_PHONE = "092-418-7735";
const STORE_LINE_ID = "@ryeandbloom";
const STORE_LAT = 13.7797;
const STORE_LNG = 100.5449;

export const storeInfo = {
  name: "Rye & Bloom Bakery",
  nameTh: "ไร แอนด์ บลูม เบเกอรี่",
  tagline: "อบสดใหม่ทุกวัน ด้วยใจรักในทุกชิ้น",
  demoNotice: "เว็บไซต์ตัวอย่างผลงาน — ข้อมูลธุรกิจเป็นข้อมูลสมมติ",
  phone: STORE_PHONE,
  phoneHref: `tel:${STORE_PHONE.replace(/-/g, "")}`,
  lineId: STORE_LINE_ID,
  lineUrl: `https://line.me/R/ti/p/${encodeURIComponent(STORE_LINE_ID)}`,
  email: "patiphan.dev@gmail.com",
  facebook: "https://www.facebook.com/ryeandbloom.bakery",
  instagram: "https://www.instagram.com/ryeandbloom.bakery",
  instagramHandle: "@ryeandbloom.bakery",
  address: "18/3 ซอยพหลโยธิน 7 (อารีย์) ถนนพหลโยธิน แขวงพญาไท เขตพญาไท กรุงเทพฯ 10400",
  landmark: "เดินจาก BTS อารีย์ ทางออก 1 ประมาณ 6 นาที มีที่จอดรถหน้าร้าน 3 คัน",
  mapEmbedUrl: `https://maps.google.com/maps?q=${STORE_LAT},${STORE_LNG}&z=16&output=embed`,
  businessHours: [
    { day: "อังคาร - ศุกร์", hours: "07:30 - 18:00" },
    { day: "เสาร์ - อาทิตย์", hours: "07:00 - 18:00" },
    { day: "จันทร์", hours: "ปิด (วันหมักแป้ง)" },
  ],
  credit: {
    developer: "Patiphan Dev",
    email: "patiphan.dev@gmail.com",
  },
} as const;
