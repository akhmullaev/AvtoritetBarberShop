import { motion } from 'framer-motion';
import { services } from '../data/config.js';
import BookButton from './BookButton.jsx';

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-5 bg-paper">
      <div className="max-w-6xl mx-auto">
        <p className="text-red uppercase tracking-[0.3em] text-xs font-semibold">Услуги</p>
        <h2 className="font-display text-4xl md:text-6xl mt-4 mb-14">Прайс</h2>

        <div className="grid md:grid-cols-2 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.1, duration: 0.6 }}
              className="group bg-white rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              <div>
                <h3 className="text-lg font-semibold group-hover:text-red transition-colors">{s.name}</h3>
                <p className="text-neutral-500 text-sm mt-1">{s.duration}</p>
              </div>
              <div className="flex items-center gap-5">
                <span className="font-semibold whitespace-nowrap">{s.price}</span>
                <BookButton className="!px-4 !py-2 !text-[11px]">Записаться</BookButton>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-neutral-500 text-xs mt-6">Цены и длительность из онлайн-записи Altegio.</p>
      </div>
    </section>
  );
}
