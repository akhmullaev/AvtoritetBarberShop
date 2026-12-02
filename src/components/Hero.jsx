import { motion } from 'framer-motion';
import BookButton from './BookButton.jsx';
import { ScissorsIcon } from './Logo.jsx';

const fade = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

const chips = ['Фейд', 'Классика', 'Моделирование бороды', 'Королевское бритьё', 'Камуфляж'];

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen pt-32 pb-20 px-5 bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <motion.p {...fade(0.1)} className="text-red uppercase tracking-[0.3em] text-xs font-semibold">
            Барбершоп · Ташкент
          </motion.p>
          <motion.h1 {...fade(0.2)} className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mt-5">
            ТВОЙ СТИЛЬ.<br />ТВОИ ПРАВИЛА.
          </motion.h1>
          <motion.p {...fade(0.35)} className="mt-7 text-lg text-neutral-700 max-w-lg leading-relaxed">
            Стрижки, борода и уход у мастеров Avtoritet. Фейд, классика, моделирование бороды и королевское бритьё.
          </motion.p>
          <motion.div {...fade(0.5)} className="mt-10 flex flex-col sm:flex-row gap-4">
            <BookButton>Записаться</BookButton>
            <a href="#gallery" className="inline-flex items-center justify-center px-7 py-3.5 border-2 border-ink text-sm font-semibold tracking-widest uppercase rounded-full hover:bg-ink hover:text-paper transition-all duration-300">
              Смотреть стрижки
            </a>
          </motion.div>
          <motion.ul {...fade(0.65)} className="mt-10 flex flex-wrap gap-2.5">
            {chips.map((c) => (
              <li key={c} className="px-4 py-2 bg-sand text-sm rounded-full">{c}</li>
            ))}
          </motion.ul>
        </div>

        <motion.div {...fade(0.3)} className="relative flex justify-center items-center h-[480px]">
          <div className="absolute w-[380px] h-[380px] rounded-full bg-sand" />
          <div className="absolute w-44 h-[400px] rounded-full overflow-hidden border-[6px] border-white shadow-2xl"
            style={{ background: 'repeating-linear-gradient(-45deg, #b8322a 0 22px, #ffffff 22px 44px, #1d3557 44px 66px)', left: '50%', transform: 'translateX(-50%) translateX(-120px)' }} />
          <div className="relative w-56 h-56 rounded-full bg-ink text-paper flex items-center justify-center shadow-2xl">
            <ScissorsIcon className="w-28 h-28" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
