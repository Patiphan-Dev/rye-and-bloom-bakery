import type { Coupon } from "@/types/cart";

export const availableCoupons: Coupon[] = [
  {
    code: "XMAS10",
    description: "ลด 10% เค้กทั้งก้อน (สูงสุด 150 บาท)",
    conditions:
      "ใช้กับเค้กทั้งก้อนทุกเมนู ลดสูงสุด 150 บาทต่อคำสั่งซื้อ วันรับเค้กต้องไม่เกิน 31 ธ.ค. 2569 สั่งล่วงหน้าอย่างน้อย 2 วัน",
    discountType: "percent",
    discountValue: 10,
    minimumSpend: 0,
    maxDiscount: 150,
    eligibleCategoryIds: ["cat-cake"],
    validUntil: "2026-12-29T16:59:59.000Z",
  },
  {
    code: "PASTRY15",
    description: "ลด 15% เพสตรี้ เมื่อซื้อเพสตรี้ครบ 450 บาท",
    conditions:
      "ใช้กับครัวซองต์และแปง โอ ช็อกโกลา เมื่อยอดเฉพาะเพสตรี้ครบ 450 บาท (ประมาณ 6 ชิ้น) ลดสูงสุด 120 บาท ใช้ได้ทั้งรับที่ร้านและจัดส่ง",
    discountType: "percent",
    discountValue: 15,
    minimumSpend: 450,
    maxDiscount: 120,
    eligibleCategoryIds: ["cat-pastry"],
    validUntil: "2026-12-15T16:59:59.000Z",
  },
  {
    code: "WELCOME50",
    description: "สมาชิกใหม่ลด 50 บาท เมื่อสั่งครบ 400 บาท",
    conditions: "สำหรับคำสั่งซื้อแรกของสมาชิกที่สมัครผ่านเว็บไซต์ ยอดสินค้าขั้นต่ำ 400 บาท 1 สิทธิ์ต่อ 1 บัญชี",
    discountType: "fixed",
    discountValue: 50,
    minimumSpend: 400,
    validUntil: "2027-03-31T16:59:59.000Z",
  },
  {
    code: "FREESHIP1000",
    description: "ส่งฟรีโซน A-B (หักค่าส่งสูงสุด 90 บาท)",
    conditions:
      "ยอดสินค้าครบ 1,000 บาท หักค่าจัดส่งให้สูงสุด 90 บาท (ส่งฟรีโซน A และ B) โซน C ชำระส่วนต่าง 50 บาท ไม่ใช้ร่วมกับคูปองอื่น",
    discountType: "free-shipping",
    discountValue: 90,
    minimumSpend: 1000,
    validUntil: "2027-01-31T16:59:59.000Z",
  },
];

export function findCouponByCode(code: string): Coupon | undefined {
  const normalizedCode = code.trim().toUpperCase();
  return availableCoupons.find((coupon) => coupon.code === normalizedCode);
}
