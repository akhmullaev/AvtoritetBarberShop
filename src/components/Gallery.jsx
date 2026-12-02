import { useEffect, useState } from 'react';
import { gallery } from '../data/config.js';
import BookButton from './BookButton.jsx';

const tabs = [
  { id: 'all', label: 'Все' },
  { id: 'haircut', label: 'Стрижки' },
  { id: 'beard', label: 'Борода' },
];

function Photo({ src, name, className = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`absolute inset-0 bg-gradient-to-br from-ink via-neutral-700 to-steel flex items-center justify-center ${className}`}>
      {!failed && (
        <img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 w-full h-full object-cover" />
      )}
      {failed && <span className="font-display text-paper/70 text-lg px-4 text-center">{name}</span>}
    </div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(null);

  const items = gallery.filter((g) => filter === 'all' || g.type === filter);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="gallery" className="py-24 md:py-32 px-5 bg-white">
      <div className="max-w-7xl mx-auto">
        <p className="text-red uppercase tracking-[0.3em] text-xs font-semibold">Галерея</p>
        <h2 className="font-display text-4xl md:text-6xl mt-4">Стрижки и борода</h2>
        <p className="mt-5 text-neutral-600 max-w-xl">Выберите стиль, нажмите на фото, чтобы посмотреть крупнее, и запишитесь к мастеру.</p>

        <div className="mt-10 flex flex-wrap gap-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${filter === t.id ? 'bg-ink text-paper' : 'bg-sand hover:bg-neutral-300'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((g) => (
            <button key={g.name} onClick={() => setActive(g)} className="group relative aspect-[3/4] overflow-hidden rounded-2xl text-left">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <Photo src={g.img} name={g.name} />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-paper font-semibold">{g.name}</h3>
                <p className="text-paper/70 text-xs mt-1 line-clamp-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">{g.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div onClick={() => setActive(null)} className="fixed inset-0 z-[60] bg-ink/90 flex items-center justify-center p-5">
          <div onClick={(e) => e.stopPropagation()} className="bg-paper rounded-3xl overflow-hidden max-w-lg w-full">
            <div className="relative aspect-[4/5]">
              <Photo src={active.img} name={active.name} />
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl">{active.name}</h3>
                <p className="text-neutral-600 text-sm mt-1">{active.desc}</p>
              </div>
              <BookButton className="!py-3 !px-5 !text-xs">Записаться</BookButton>
            </div>
          </div>
          <button onClick={() => setActive(null)} className="absolute top-5 right-5 text-paper text-3xl" aria-label="Закрыть">×</button>
        </div>
      )}
    </section>
  );
}
