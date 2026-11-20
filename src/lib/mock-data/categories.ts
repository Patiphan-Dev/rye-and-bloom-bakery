import type { Category } from "@/types/product";
import { unsplashUrl } from "@/lib/media/resolve-media";
import { UNSPLASH } from "./unsplash-ids";

export const categories: Category[] = [
  {
    id: "cat-bread",
    slug: "bread",
    name: "ขนมปัง",
    description: "ซาวร์โดว์ ไรย์ โชกุปัง อบรอบเช้าทุกวันอังคาร-อาทิตย์",
    imageUrl: unsplashUrl(UNSPLASH.rusticLoaves, 800),
  },
  {
    id: "cat-cake",
    slug: "cake",
    name: "เค้ก",
    description: "เค้กทั้งก้อน 1-2 ปอนด์ สั่งล่วงหน้า 1-2 วัน เขียนข้อความฟรี",
    imageUrl: unsplashUrl(UNSPLASH.chocolateCake, 800),
  },
  {
    id: "cat-pastry",
    slug: "pastry",
    name: "เพสตรี้",
    description: "ครัวซองต์เนย AOP ฝรั่งเศส อบวันละ 2 รอบ",
    imageUrl: unsplashUrl(UNSPLASH.croissantSingle, 800),
  },
  {
    id: "cat-cookie",
    slug: "cookie",
    name: "คุกกี้",
    description: "คุกกี้ชิ้นใหญ่ 90 กรัม เก็บได้ 7 วัน เหมาะเป็นของฝาก",
    imageUrl: unsplashUrl(UNSPLASH.chocolateChipCookies, 800),
  },
  {
    id: "cat-cupcake",
    slug: "cupcake",
    name: "คัพเค้ก",
    description: "คัพเค้กครีมหวานน้อย รับสั่งทำ 12 ชิ้นขึ้นไป",
    imageUrl: unsplashUrl(UNSPLASH.buttercreamCupcakes, 800),
  },
  {
    id: "cat-donut",
    slug: "donut",
    name: "โดนัท",
    description: "โดนัทแป้งบริยอช ทอดสดทุกเช้า",
    imageUrl: unsplashUrl(UNSPLASH.pinkSprinkleDonuts, 800),
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}
