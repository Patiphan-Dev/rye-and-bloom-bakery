export interface DeliveryZone {
  id: string;
  label: string;
  areas: string;
  fee: number;
}

/**
 * Flat zone fees, set a little under what a Lalamove/Grab motorbike costs for
 * the same distance from Ari (see docs/DATA-NOTES.md) because the shop batches
 * deliveries into two rounds a day.
 */
export const deliveryZones: DeliveryZone[] = [
  { id: "zone-a", label: "โซน A (ไม่เกิน 5 กม.)", areas: "พญาไท ราชเทวี สะพานควาย ดินแดง สามเสนใน", fee: 60 },
  { id: "zone-b", label: "โซน B (5-10 กม.)", areas: "จตุจักร บางซื่อ ห้วยขวาง ดุสิต ปทุมวัน ลาดพร้าวช่วงต้น", fee: 90 },
  { id: "zone-c", label: "โซน C (10-15 กม.)", areas: "สาทร สีลม สุขุมวิทถึงเอกมัย บางเขน หลักสี่ บางกะปิ", fee: 140 },
];

export const DEFAULT_DELIVERY_ZONE_ID = "zone-a";

export const deliveryRounds = ["11:00 - 13:00", "15:00 - 17:00"];
export const pickupSlots = ["08:00 - 10:00", "10:00 - 12:00", "12:00 - 14:00", "14:00 - 16:00", "16:00 - 18:00"];

export const deliveryPolicyNotes = [
  "ส่งวันอังคาร-อาทิตย์ วันละ 2 รอบ สั่งก่อน 20:00 น. ส่งได้ตั้งแต่วันถัดไป",
  "นอกโซน C ส่งผ่าน Lalamove ตามระยะทางจริง ลูกค้าชำระค่าส่งเอง ทางร้านเรียกรถและแพ็กให้",
  "เค้กทั้งก้อนส่งเฉพาะโซน A-B เพื่อไม่ให้ครีมเสียรูป พื้นที่อื่นแนะนำรับที่ร้าน",
];

export function getDeliveryZoneById(zoneId: string): DeliveryZone | undefined {
  return deliveryZones.find((zone) => zone.id === zoneId);
}
