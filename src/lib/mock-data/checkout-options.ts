import type { FulfillmentMethod, PaymentMethod } from "@/types/order";

export const fulfillmentOptions: { value: FulfillmentMethod; label: string; description: string }[] = [
  { value: "pickup", label: "รับที่ร้าน (อารีย์)", description: "ไม่มีค่าใช้จ่าย เลือกช่วงเวลาได้ 08:00-18:00 น. ทุกวันอังคาร-อาทิตย์" },
  { value: "delivery", label: "จัดส่งถึงบ้าน", description: "ส่งในรัศมี 15 กม. วันละ 2 รอบ ค่าส่ง 60-140 บาทตามโซน" },
];

export const paymentOptions: { value: PaymentMethod; label: string; description: string }[] = [
  { value: "promptpay", label: "พร้อมเพย์ / โอนเงิน", description: "สแกน QR พร้อมเพย์แล้วส่งสลิปทาง LINE ร้านยืนยันออเดอร์ภายใน 30 นาที" },
  { value: "cash-on-pickup", label: "เงินสดเมื่อรับที่ร้าน", description: "เฉพาะออเดอร์รับที่ร้านที่ไม่มีเค้กทั้งก้อน (เค้กต้องโอนมัดจำก่อน)" },
  { value: "credit-card", label: "บัตรเครดิต / เดบิต", description: "Visa / Mastercard / JCB ผ่านระบบชำระเงินที่รองรับ 3D Secure" },
];

/** Earliest date the customer may pick, as YYYY-MM-DD, using the browser's real clock. */
export function getEarliestScheduleDate(leadTimeDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + Math.max(1, leadTimeDays));
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}
