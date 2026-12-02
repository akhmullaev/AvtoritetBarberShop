import { faq } from '../data/config.js';

export default function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 px-5 bg-paper">
      <div className="max-w-3xl mx-auto">
        <p className="text-red uppercase tracking-[0.3em] text-xs font-semibold">FAQ</p>
        <h2 className="font-display text-4xl md:text-5xl mt-4 mb-12">Частые вопросы</h2>
        <div className="divide-y divide-neutral-300 border-y border-neutral-300">
          {faq.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex justify-between items-center cursor-pointer list-none text-lg font-medium">
                {item.q}
                <span className="text-red text-2xl transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="text-neutral-600 mt-4 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
