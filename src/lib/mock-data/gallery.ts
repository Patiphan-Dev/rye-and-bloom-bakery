import type { GalleryImage, StoreHighlight, TeamMember } from "@/types/content";
import { resolveMedia, unsplashUrl } from "@/lib/media/resolve-media";
import { UNSPLASH } from "./unsplash-ids";

const GALLERY_WIDTH = 800;
const TEAM_WIDTH = 600;

function galleryUrl(photoId: string): string {
  return unsplashUrl(photoId, GALLERY_WIDTH);
}

export const galleryImages: GalleryImage[] = [
  { id: "gal-001", url: galleryUrl(UNSPLASH.rusticLoaves), alt: "ซาวร์โดว์รอบเช้าเพิ่งออกจากเตา", category: "product" },
  { id: "gal-002", url: galleryUrl(UNSPLASH.breadShelves), alt: "ชั้นขนมปังหน้าร้านก่อนเปิด 07:30 น.", category: "store" },
  { id: "gal-003", url: galleryUrl(UNSPLASH.counterPayment), alt: "เคาน์เตอร์ชำระเงิน รับทั้งพร้อมเพย์และบัตร", category: "store" },
  { id: "gal-004", url: galleryUrl(UNSPLASH.chocolateCake), alt: "ช็อกโกแลตฟัดจ์เค้กสำหรับงานวันเกิด", category: "product" },
  { id: "gal-005", url: galleryUrl(UNSPLASH.croissantSingle), alt: "ครัวซองต์เนยฝรั่งเศสรอบ 07:00 น.", category: "product" },
  { id: "gal-006", url: galleryUrl(UNSPLASH.cafeInterior), alt: "มุมนั่งทานในร้าน 18 ที่นั่ง", category: "store" },
  { id: "gal-007", url: galleryUrl(UNSPLASH.buttercreamCupcakes), alt: "คัพเค้กบัตเตอร์ครีมสั่งทำสำหรับงานวันเกิด", category: "product" },
  { id: "gal-008", url: galleryUrl(UNSPLASH.croissantTray), alt: "ถาดเพสตรี้ก่อนเข้าเตาอบ", category: "product" },
  { id: "gal-009", url: galleryUrl(UNSPLASH.kneadingDough), alt: "เวิร์กช็อปซาวร์โดว์สำหรับมือใหม่ จัดเดือนละครั้ง", category: "event" },
  { id: "gal-010", url: galleryUrl(UNSPLASH.assortedBreads), alt: "ขนมปังหลากชนิดสำหรับออเดอร์จัดเลี้ยง", category: "product" },
  { id: "gal-011", url: galleryUrl(UNSPLASH.bakeryInteriorWarm), alt: "บรรยากาศในร้านช่วงเย็น", category: "store" },
  { id: "gal-012", url: galleryUrl(UNSPLASH.ryeSourdoughSliced), alt: "หน้าตัดซาวร์โดว์ข้าวไรย์ 30%", category: "product" },
];

export const teamMembers: TeamMember[] = [
  {
    id: "team-001",
    name: "ปัณฑิตา (มินท์) ศรีวงศ์",
    role: "ผู้ก่อตั้งและหัวหน้าเชฟเพสตรี้",
    bio: "เรียนหลักสูตรเพสตรี้ที่กรุงเทพฯ แล้วทำงานในครัวเบเกอรี่โรงแรมย่านสาทร 6 ปี ก่อนเริ่มอบซาวร์โดว์ขายที่ตลาดนัดเมื่อปี 2564 ดูแลสูตรครัวซองต์และเค้กทุกเมนูของร้าน",
    imageUrl: resolveMedia("team-head-chef", unsplashUrl(UNSPLASH.kneadingDough, TEAM_WIDTH)),
  },
  {
    id: "team-002",
    name: "ธีรภัทร (กอล์ฟ) ใจดี",
    role: "เชฟขนมปัง",
    bio: "ดูแลหัวเชื้อซาวร์โดว์ของร้านตั้งแต่วันแรก เริ่มงานตี 4 ทุกวันเพื่อให้ขนมปังรอบแรกออกจากเตาทัน 07:00 น. และเป็นผู้สอนเวิร์กช็อปซาวร์โดว์ประจำเดือน",
    imageUrl: unsplashUrl(UNSPLASH.chefPortrait, TEAM_WIDTH),
  },
  {
    id: "team-003",
    name: "ศิริพร (แนน) บุญมา",
    role: "เชฟตกแต่งเค้ก",
    bio: "รับผิดชอบเค้กสั่งทำและคัพเค้กงานวันเกิดทั้งหมด ถนัดงานครีมพาสเทลและตัวอักษรบนเค้ก ตรวจรายละเอียดออเดอร์กับลูกค้าทาง LINE ก่อนลงมือทุกครั้ง",
    imageUrl: resolveMedia("team-cake-decorator", unsplashUrl(UNSPLASH.pastelCupcakes, TEAM_WIDTH)),
  },
];

export const storeHighlights: StoreHighlight[] = [
  { id: "hl-001", icon: "🌾", title: "หัวเชื้อธรรมชาติ", description: "ซาวร์โดว์ทุกก้อนใช้หัวเชื้อที่เลี้ยงมาตั้งแต่ปี 2564 หมักเย็น 36 ชั่วโมง" },
  { id: "hl-002", icon: "🧈", title: "เนยแท้ 100%", description: "ครัวซองต์ใช้เนย AOP ฝรั่งเศส ไม่ใช้มาการีนหรือเนยผสมในทุกเมนู" },
  { id: "hl-003", icon: "🔥", title: "อบวันต่อวัน", description: "ขนมปังและเพสตรี้อบใหม่ทุกเช้า ของที่เหลือตอนปิดร้านนำไปบริจาค ไม่ขายข้ามวัน" },
  { id: "hl-004", icon: "🛵", title: "ส่งวันละ 2 รอบ", description: "รอบ 11:00 และ 15:00 น. ในรัศมี 15 กม. จากอารีย์ ค่าส่งเริ่ม 60 บาท" },
];
