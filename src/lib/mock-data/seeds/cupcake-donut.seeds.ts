import type { ProductSeed } from "../product-builder";
import { flavorVariantGroup } from "../product-builder";
import { UNSPLASH } from "../unsplash-ids";

const CUPCAKE_STORAGE = "แช่ตู้เย็นช่องธรรมดา ทานให้หมดภายใน 3 วัน นำออกจากตู้เย็น 10 นาทีก่อนทานครีมจะนุ่มขึ้น";
const DONUT_STORAGE = "อร่อยที่สุดภายในวันที่ซื้อ ไม่แนะนำให้แช่ตู้เย็น ถ้าเหลืออุ่นไมโครเวฟ 8-10 วินาที";

export const cupcakeDonutSeeds: ProductSeed[] = [
  {
    slug: "vanilla-buttercream-cupcake",
    name: "คัพเค้กบัตเตอร์ครีม",
    categoryId: "cat-cupcake",
    shortDescription: "คัพเค้กเนื้อนุ่ม ครีมสวิสเมอแรงก์บัตเตอร์ครีมหวานน้อย เลือกได้ 3 รส",
    description:
      "ใช้สวิสเมอแรงก์บัตเตอร์ครีมที่เบาและหวานน้อยกว่าบัตเตอร์ครีมแบบอเมริกัน เนื้อเค้กวานิลลาจากฝักวานิลลาแท้ สั่ง 12 ชิ้นขึ้นไปสำหรับงานวันเกิด/งานบริษัท แจ้งสีครีมได้ (สั่งล่วงหน้า 2 วัน)",
    ingredients: ["แป้งเค้ก", "เนยจืด", "ไข่ไก่", "น้ำตาล", "นมสด", "ฝักวานิลลา", "ไข่ขาว (ครีม)"],
    allergens: ["กลูเตน (ข้าวสาลี)", "นม", "ไข่"],
    storageInstructions: CUPCAKE_STORAGE,
    shelfLifeDays: 3,
    weightGrams: 95,
    price: 65,
    images: [{ unsplashId: UNSPLASH.buttercreamCupcakes }],
    stockQuantity: 20,
    rating: 4.5,
    reviewCount: 36,
    variantGroups: [flavorVariantGroup(["วานิลลา", "ช็อกโกแลต", "เอิร์ลเกรย์"])],
    daysAgoCreated: 600,
  },
  {
    slug: "redvelvet-cupcake",
    name: "เรดเวลเวทคัพเค้ก",
    categoryId: "cat-cupcake",
    shortDescription: "เรดเวลเวทบัตเตอร์มิลค์ ครีมชีสฟรอสติ้งเปรี้ยวนิดๆ",
    description:
      "เนื้อเค้กใช้บัตเตอร์มิลค์และโกโก้เล็กน้อยตามสูตรดั้งเดิม เนื้อนุ่มแน่นกว่าคัพเค้กวานิลลา ฟรอสติ้งครีมชีสออสเตรเลียตีกับเนย รสเปรี้ยวอมหวาน โรยเศษเค้กด้านบน",
    ingredients: ["แป้งเค้ก", "บัตเตอร์มิลค์", "ผงโกโก้", "ครีมชีส", "เนยจืด", "ไข่ไก่", "น้ำตาล", "สีผสมอาหาร"],
    allergens: ["กลูเตน (ข้าวสาลี)", "นม", "ไข่"],
    storageInstructions: CUPCAKE_STORAGE,
    shelfLifeDays: 3,
    weightGrams: 100,
    price: 75,
    images: [{ unsplashId: UNSPLASH.redVelvetCupcake }],
    stockQuantity: 12,
    rating: 4.7,
    reviewCount: 29,
    daysAgoCreated: 480,
  },
  {
    slug: "classic-glazed-donut",
    name: "โดนัทบริยอชเคลือบน้ำตาล",
    categoryId: "cat-donut",
    shortDescription: "แป้งบริยอชเนยสด หมักข้ามคืน ทอดสดทุกเช้า เคลือบน้ำตาลไอซิ่งบาง",
    description:
      "โดนัทแป้งบริยอชที่ผสมเนยและไข่ หมักข้ามคืนก่อนทอด เนื้อจึงนุ่มเหนียวและไม่อมน้ำมัน เคลือบน้ำตาลไอซิ่งผสมวานิลลาบางๆ หวานพอดี ทอดวันละรอบเดียวตอนเช้า",
    ingredients: ["แป้งขนมปัง", "เนยจืด", "ไข่ไก่", "นมสด", "น้ำตาล", "ยีสต์", "น้ำตาลไอซิ่ง", "น้ำมันรำข้าว (ทอด)"],
    allergens: ["กลูเตน (ข้าวสาลี)", "นม", "ไข่"],
    storageInstructions: DONUT_STORAGE,
    shelfLifeDays: 1,
    weightGrams: 70,
    price: 45,
    images: [{ unsplashId: UNSPLASH.pinkSprinkleDonuts, mediaId: "classic-glazed-donut" }],
    stockQuantity: 28,
    isBestSeller: true,
    rating: 4.6,
    reviewCount: 61,
    daysAgoCreated: 540,
  },
  {
    slug: "matcha-strawberry-donut",
    name: "โดนัทมัทฉะไส้ครีมสตรอว์เบอร์รี่",
    categoryId: "cat-donut",
    shortDescription: "โดนัทบริยอชเคลือบมัทฉะ สอดไส้ครีมสตรอว์เบอร์รี่สด เมนูหน้าหนาว",
    description:
      "เมนูพิเศษช่วงสตรอว์เบอร์รี่ไทยออก โดนัทบริยอชเคลือบมัทฉะกลาซ สอดไส้คัสตาร์ดผสมสตรอว์เบอร์รี่สดสับ รสหวานเปรี้ยวตัดกับมัทฉะที่ขมนิดๆ ทำวันละ 30 ชิ้น",
    ingredients: ["แป้งขนมปัง", "เนยจืด", "ไข่ไก่", "นมสด", "ผงมัทฉะ", "สตรอว์เบอร์รี่สด", "ครีมสด", "น้ำตาล"],
    allergens: ["กลูเตน (ข้าวสาลี)", "นม", "ไข่"],
    storageInstructions: DONUT_STORAGE,
    shelfLifeDays: 1,
    weightGrams: 85,
    price: 65,
    images: [{ unsplashId: UNSPLASH.pinkSprinkleDonuts, mediaId: "matcha-strawberry-donut" }],
    stockQuantity: 4,
    isNew: true,
    isSeasonal: true,
    rating: 4.6,
    reviewCount: 14,
    daysAgoCreated: 9,
  },
];
