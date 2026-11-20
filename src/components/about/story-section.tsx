import Image from "next/image";
import { storeInfo } from "@/lib/mock-data/store-info";
import { resolveMedia, unsplashUrl } from "@/lib/media/resolve-media";
import { UNSPLASH } from "@/lib/mock-data/unsplash-ids";

export function StorySection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl md:order-1">
          <Image
            src={resolveMedia("about-storefront", unsplashUrl(UNSPLASH.breadShelves, 1000))}
            alt="ชั้นขนมปังหน้าร้านย่านอารีย์ช่วงเช้า"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="order-1 md:order-2">
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-terracotta">ประวัติร้าน</p>
          <h1 className="font-heading text-3xl text-ink sm:text-4xl">เรื่องราวของ {storeInfo.nameTh}</h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            {storeInfo.nameTh} เริ่มจากซาวร์โดว์ 20 ก้อนที่เชฟมินท์อบด้วยเตาในคอนโดแล้วนำไปขายที่ตลาดนัดสุดสัปดาห์เมื่อปี 2564
            ชื่อร้านมาจากขนมปังข้าวไรย์ (Rye) ก้อนแรกที่ขายหมดตั้งแต่ 9 โมงเช้า กับความตั้งใจให้ร้านค่อยๆ เติบโต (Bloom) ไปพร้อมลูกค้าประจำ
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            วันนี้ร้านมีทีม 7 คน อบขนมปังและเพสตรี้วันละประมาณ 250 ชิ้นในห้องแถวเล็กๆ ซอยอารีย์
            แต่ยังทำทุกอย่างด้วยมือ ใช้หัวเชื้อตัวเดิม และอบวันต่อวันเหมือนตอนเริ่มต้น
          </p>
        </div>
      </div>
    </section>
  );
}
