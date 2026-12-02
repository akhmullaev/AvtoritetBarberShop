import { SITE } from '../data/config.js';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="bg-ink text-paper py-12 px-5 pb-28 md:pb-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
        <Logo light />
        {SITE.instagram && (
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-red transition-colors">Instagram</a>
        )}
        <p className="text-paper/50">© {new Date().getFullYear()} {SITE.name}</p>
      </div>
    </footer>
  );
}
