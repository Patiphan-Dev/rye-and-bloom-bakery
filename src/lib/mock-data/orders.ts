import type { Order } from "@/types/order";

/** Demo order history shown to any signed-in member; prices match the current catalogue. */
export const mockOrderHistory: Order[] = [
  {
    id: "order-003",
    orderNumber: "RB20261119-007",
    placedAt: "2026-11-19T12:41:00.000Z",
    status: "preparing",
    fulfillmentMethod: "pickup",
    scheduledDate: "2026-11-22",
    scheduledTimeSlot: "14:00 - 16:00",
    items: [
      { productName: "คุกกี้มัทฉะไวท์ช็อกแมคคาเดเมีย", variantSummary: "-", quantity: 6, unitPrice: 75 },
      { productName: "โชกุปังนมฮอกไกโด", variantSummary: "-", quantity: 1, unitPrice: 125 },
    ],
    subtotal: 575,
    shippingFee: 0,
    discount: 0,
    total: 575,
  },
  {
    id: "order-002",
    orderNumber: "RB20261102-014",
    placedAt: "2026-11-02T01:15:00.000Z",
    status: "completed",
    fulfillmentMethod: "pickup",
    scheduledDate: "2026-11-03",
    scheduledTimeSlot: "08:00 - 10:00",
    items: [
      { productName: "ซาวร์โดว์คันทรีโลฟ", variantSummary: "-", quantity: 1, unitPrice: 220 },
      { productName: "ครัวซองต์เนยฝรั่งเศส", variantSummary: "-", quantity: 4, unitPrice: 75 },
    ],
    subtotal: 520,
    shippingFee: 0,
    discount: 0,
    total: 520,
  },
  {
    id: "order-001",
    orderNumber: "RB20261018-031",
    placedAt: "2026-10-18T09:27:00.000Z",
    status: "completed",
    fulfillmentMethod: "delivery",
    scheduledDate: "2026-10-20",
    scheduledTimeSlot: "15:00 - 17:00",
    items: [
      { productName: "ช็อกโกแลตฟัดจ์เค้ก", variantSummary: "2 ปอนด์ (8 นิ้ว, 12-15 ที่)", quantity: 1, unitPrice: 980 },
    ],
    subtotal: 980,
    shippingFee: 90,
    discount: 50,
    total: 1020,
  },
];
