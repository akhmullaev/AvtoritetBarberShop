import { SITE } from '../data/config.js';
import BookButton from './BookButton.jsx';

export default function Contacts() {
  return (
    <section id="contacts" className="py-24 md:py-32 px-5 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-red uppercase tracking-[0.3em] text-xs font-semibold">Контакты</p>
          <h2 className="font-display text-4xl md:text-6xl mt-4 mb-10">Приходите</h2>
          <ul className="space-y-6">
            <li><span className="block text-neutral-500 text-xs uppercase tracking-widest mb-1">Адрес</span>{SITE.address}</li>
            <li><span className="block text-neutral-500 text-xs uppercase tracking-widest mb-1">Телефон</span>{SITE.phone}</li>
            <li><span className="block text-neutral-500 text-xs uppercase tracking-widest mb-1">График</span>{SITE.hours}</li>
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <BookButton>Записаться</BookButton>
            {SITE.mapUrl && (
              <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-7 py-3.5 border-2 border-ink rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-ink hover:text-paper transition-all">
                Маршрут
              </a>
            )}
          </div>
        </div>
        <div className="min-h-64 rounded-3xl bg-sand flex items-center justify-center text-neutral-500 text-sm p-6 text-center">
          Карта Google Maps — добавьте ссылку в src/data/config.js
        </div>
      </div>
    </section>
  );
}
