import { faqs } from "@/lib/mock-data/faqs";

export function FaqSection() {
  return (
    <section className="mt-14" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-center font-heading text-2xl text-ink">
        คำถามที่พบบ่อย
      </h2>
      <div className="mx-auto mt-6 max-w-3xl divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-card">
        {faqs.map((faq) => (
          <details key={faq.question} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink">
              <span>{faq.question}</span>
              <span className="shrink-0 text-terracotta transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
