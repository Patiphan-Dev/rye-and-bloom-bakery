import { storeInfo } from "@/lib/mock-data/store-info";

export function DeveloperCreditSection() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-medium uppercase tracking-wide text-terracotta">เกี่ยวกับเว็บไซต์นี้</p>
      <h2 className="mt-2 font-heading text-2xl text-ink">ออกแบบและพัฒนาโดย {storeInfo.credit.developer}</h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        ระบบร้านเบเกอรี่ครบวงจร ทั้งหน้าร้านออนไลน์ ตะกร้าและคูปอง เลือกรอบรับ-ส่ง ระบบสมาชิก และบทความ
        สนใจทำเว็บไซต์ลักษณะนี้ให้ธุรกิจของคุณ ติดต่อได้ทางอีเมลด้านล่าง
      </p>
      <a
        href={`mailto:${storeInfo.credit.email}`}
        className="mt-4 inline-block text-sm font-medium text-terracotta hover:underline"
      >
        {storeInfo.credit.email}
      </a>
    </section>
  );
}
