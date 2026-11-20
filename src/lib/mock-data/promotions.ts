import type { Promotion } from "@/types/content";
import { resolveMedia, unsplashUrl } from "@/lib/media/resolve-media";
import { findCouponByCode } from "./coupons";
import { MOCK_TODAY_ISO } from "./mock-clock";
import { UNSPLASH } from "./unsplash-ids";

interface PromotionSeed {
  id: string;
  couponCode: string;
  title: string;
  description: string;
  imageUrl: string;
  discountLabel: string;
}

const promotionSeeds: PromotionSeed[] = [
  {
    id: "promo-001",
    couponCode: "XMAS10",
    title: "จองเค้กคริสต์มาส-ปีใหม่ ลด 10%",
    description:
      "เค้กทั้งก้อนทุกเมนู ลด 10% (สูงสุด 150 บาท) สำหรับวันรับไม่เกิน 31 ธ.ค. ช่วง 23-31 ธ.ค. คิวเต็มเร็ว แนะนำจองล่วงหน้า",
    imageUrl: resolveMedia("promo-holiday-cake", unsplashUrl(UNSPLASH.chocolateCakeSquares)),
    discountLabel: "ลด 10%",
  },
  {
    id: "promo-002",
    couponCode: "PASTRY15",
    title: "เพสตรี้ครบ 450 บาท ลด 15%",
    description: "ครัวซองต์หรือแปง โอ ช็อกโกลา รวมกันประมาณ 6 ชิ้นขึ้นไป ลดทันที 15% สูงสุด 120 บาท เหมาะกับประชุมเช้า",
    imageUrl: unsplashUrl(UNSPLASH.croissantTray),
    discountLabel: "ลด 15%",
  },
  {
    id: "promo-003",
    couponCode: "WELCOME50",
    title: "สมาชิกใหม่ลด 50 บาท",
    description: "สมัครสมาชิกผ่านเว็บไซต์แล้วใช้โค้ดกับคำสั่งซื้อแรก เมื่อยอดสินค้าครบ 400 บาท",
    imageUrl: unsplashUrl(UNSPLASH.pastelCupcakes),
    discountLabel: "ลด 50 บาท",
  },
  {
    id: "promo-004",
    couponCode: "FREESHIP1000",
    title: "ครบ 1,000 บาท ส่งฟรีโซน A-B",
    description: "หักค่าจัดส่งให้สูงสุด 90 บาท ครอบคลุมพญาไท ราชเทวี จตุจักร บางซื่อ ห้วยขวาง ปทุมวัน และพื้นที่ใกล้เคียง",
    imageUrl: resolveMedia("promo-delivery-box", unsplashUrl(UNSPLASH.assortedBreads)),
    discountLabel: "ส่งฟรี",
  },
];

function toPromotion(seed: PromotionSeed): Promotion {
  const coupon = findCouponByCode(seed.couponCode);
  if (!coupon) {
    throw new Error(`Promotion ${seed.id} references unknown coupon ${seed.couponCode}`);
  }
  return {
    id: seed.id,
    title: seed.title,
    description: seed.description,
    conditions: coupon.conditions,
    imageUrl: seed.imageUrl,
    discountLabel: seed.discountLabel,
    code: coupon.code,
    validUntil: coupon.validUntil,
  };
}

export const promotions: Promotion[] = promotionSeeds.map(toPromotion);

export function getActivePromotions(): Promotion[] {
  const today = new Date(MOCK_TODAY_ISO);
  return promotions.filter((promo) => new Date(promo.validUntil) > today);
}
