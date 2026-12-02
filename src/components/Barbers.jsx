import { barbers } from '../data/config.js';
import BookButton from './BookButton.jsx';

export default function Barbers() {
  return (
    <section id="barbers" className="py-24 md:py-32 px-5 bg-ink text-paper">
      <div className="max-w-6xl mx-auto">
        <p className="text-red uppercase tracking-[0.3em] text-xs font-semibold">Команда</p>
        <h2 className="font-display text-4xl md:text-6xl mt-4 mb-14">Наши мастера</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {barbers.map((b) => (
            <div key={b.name} className="group rounded-3xl border border-white/10 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-red">
              <div className="w-24 h-24 rounded-full bg-red flex items-center justify-center font-display text-3xl text-white transition-transform duration-500 group-hover:scale-105">
                {b.initials}
              </div>
              <h3 className="mt-6 text-2xl font-display">{b.name}</h3>
              <p className="text-paper/60 text-sm mt-1">{b.role}</p>
              <p className="text-paper/40 text-xs mt-3">{b.reviews} отзывов в Altegio</p>
              <BookButton className="mt-6 w-full !py-3 !text-xs !bg-paper !text-ink hover:!bg-red hover:!text-white">Записаться к мастеру</BookButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
