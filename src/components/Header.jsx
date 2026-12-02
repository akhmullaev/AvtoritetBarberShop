import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';
import BookButton from './BookButton.jsx';

const links = [
  { href: '#gallery', label: 'Стрижки' },
  { href: '#services', label: 'Услуги' },
  { href: '#barbers', label: 'Мастера' },
  { href: '#faq', label: 'Вопросы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-paper/95 backdrop-blur shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
        <Logo />

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-red transition-colors">{l.label}</a>
          ))}
          <BookButton className="!px-5 !py-2.5 !text-xs">Записаться</BookButton>
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5" aria-label="Меню">
          <span className={`block h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-500 bg-paper ${open ? 'max-h-96' : 'max-h-0'}`}>
        <nav className="flex flex-col px-5 pb-6 gap-5 text-base font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <BookButton className="w-full">Записаться</BookButton>
        </nav>
      </div>
    </header>
  );
}
