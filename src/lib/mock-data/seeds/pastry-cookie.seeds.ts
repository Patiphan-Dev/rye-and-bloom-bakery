import type { ProductSeed } from "../product-builder";
import { UNSPLASH } from "../unsplash-ids";

const LAMINATED_PASTRY_STORAGE =
  "อร่อยที่สุดภายในวันที่ซื้อ ถ้าเหลือให้ใส่กล่องปิดสนิท วันรุ่งขึ้นอุ่นเตาอบหรือหม้อทอดไร้น้ำมัน 170°C 3-4 นาทีให้กลับมากรอบ";

const COOKIE_STORAGE = "เก็บในกล่องหรือโหลปิดสนิทที่อุณหภูมิห้อง ห่างจากแดด ทานให้หมดภายใน 7 วัน";

export const pastryCookieSeeds: ProductSeed[] = [
  {
    slug: "butter-croissant",
    name: "ครัวซองต์เนยฝรั่งเศส",
    categoryId: "cat-pastry",
    shortDescription: "เนย AOP จากฝรั่งเศส พับ 27 ชั้น อบรอบแรก 07:00 น. ทุกเช้า",
    description:
      "ใช้เนยแท้ AOP จากแคว้นชาร็องต์-ปัวตู ฝรั่งเศส พับแป้ง 3 รอบได้ 27 ชั้น พักแป้งข้ามคืนก่อนอบ เปลือกกรอบเป็นแผ่นบางร่วงเป็นเกล็ด ข้างในเป็นรังผึ้งโปร่ง อบวันละ 2 รอบคือ 07:00 และ 11:00 น. วันเสาร์-อาทิตย์มักหมดก่อนเที่ยง",
    ingredients: ["แป้งสาลีฝรั่งเศส T45", "เนย AOP", "นมสด", "น้ำตาล", "ยีสต์", "เกลือ", "ไข่ไก่ (ทาหน้า)"],
    allergens: ["กลูเตน (ข้าวสาลี)", "นม", "ไข่"],
    storageInstructions: LAMINATED_PASTRY_STORAGE,
    shelfLifeDays: 1,
    weightGrams: 75,
    price: 75,
    images: [{ unsplashId: UNSPLASH.croissantSingle }, { unsplashId: UNSPLASH.croissantTray }],
    stockQuantity: 24,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 132,
    daysAgoCreated: 1000,
  },
  {
    slug: "pain-au-chocolat",
    name: "แปง โอ ช็อกโกลา",
    categoryId: "cat-pastry",
    shortDescription: "แป้งครัวซองต์ม้วนช็อกโกแลตแท่ง 2 แท่ง ดาร์กช็อกโกแลต 48%",
    description:
      "ใช้แป้งเดียวกับครัวซองต์ ม้วนห่อช็อกโกแลตแท่งสำหรับอบโดยเฉพาะ 2 แท่งต่อชิ้น ช็อกโกแลตละลายเยิ้มเวลาอุ่น หวานขมกำลังดี เด็กๆ และผู้ใหญ่ชอบพอกัน",
    ingredients: ["แป้งสาลีฝรั่งเศส T45", "เนย AOP", "ช็อกโกแลตแท่ง 48%", "นมสด", "น้ำตาล", "ยีสต์", "ไข่ไก่ (ทาหน้า)"],
    allergens: ["กลูเตน (ข้าวสาลี)", "นม", "ไข่", "ถั่วเหลือง (เลซิทินในช็อกโกแลต)"],
    storageInstructions: LAMINATED_PASTRY_STORAGE,
    shelfLifeDays: 1,
    weightGrams: 85,
    price: 85,
    images: [{ unsplashId: UNSPLASH.croissantTray, mediaId: "pain-au-chocolat" }],
    stockQuantity: 15,
    rating: 4.8,
    reviewCount: 57,
    daysAgoCreated: 820,
  },
  {
    slug: "chocolate-chip-cookie",
    name: "ช็อกโกแลตชิพคุกกี้",
    categoryId: "cat-cookie",
    shortDescription: "คุกกี้หนาขอบกรอบกลางหนึบ ใช้เนยสีน้ำตาลและช็อกโกแลต 2 ชนิด",
    description:
      "เคี่ยวเนยจนเป็นเนยสีน้ำตาล (brown butter) ให้กลิ่นหอมคล้ายคาราเมล พักแป้งในตู้เย็น 24 ชั่วโมงก่อนอบ ใส่ทั้งดาร์กช็อกโกแลตสับและช็อกโกแลตชิพ โรยเกลือทะเลบางๆ ด้านบนตัดหวาน ขายเป็นชิ้นหรือกล่อง 6 ชิ้นสำหรับเป็นของฝาก",
    ingredients: ["แป้งสาลีอเนกประสงค์", "เนยจืด", "ดาร์กช็อกโกแลต 55%", "ช็อกโกแลตชิพ", "น้ำตาลทรายแดง", "ไข่ไก่", "เกลือทะเล"],
    allergens: ["กลูเตน (ข้าวสาลี)", "นม", "ไข่", "ถั่วเหลือง (เลซิทินในช็อกโกแลต)"],
    storageInstructions: COOKIE_STORAGE,
    shelfLifeDays: 7,
    weightGrams: 90,
    price: 65,
    images: [{ unsplashId: UNSPLASH.chocolateChipCookies }],
    stockQuantity: 36,
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 104,
    daysAgoCreated: 760,
  },
  {
    slug: "matcha-white-choc-cookie",
    name: "คุกกี้มัทฉะไวท์ช็อกแมคคาเดเมีย",
    categoryId: "cat-cookie",
    shortDescription: "คุกกี้มัทฉะสีเขียวเข้ม ไวท์ช็อกโกแลตก้อนโต และแมคคาเดเมียอบ",
    description:
      "ใช้ผงมัทฉะอุจิตัวเดียวกับเค้กมัทฉะ ให้รสชาเขียวชัดไม่จาง ไวท์ช็อกโกแลตช่วยตัดความขม แมคคาเดเมียอบเพิ่มความมัน เนื้อขอบกรอบตรงกลางนุ่ม",
    ingredients: ["แป้งสาลีอเนกประสงค์", "ผงมัทฉะอุจิ", "ไวท์ช็อกโกแลต", "แมคคาเดเมีย", "เนยจืด", "น้ำตาล", "ไข่ไก่"],
    allergens: ["กลูเตน (ข้าวสาลี)", "นม", "ไข่", "ถั่วเปลือกแข็ง (แมคคาเดเมีย)", "ถั่วเหลือง"],
    storageInstructions: COOKIE_STORAGE,
    shelfLifeDays: 7,
    weightGrams: 90,
    price: 75,
    images: [{ unsplashId: UNSPLASH.chocolateChipCookies, mediaId: "matcha-white-choc-cookie" }],
    stockQuantity: 5,
    isNew: true,
    rating: 4.7,
    reviewCount: 23,
    daysAgoCreated: 26,
  },
];
