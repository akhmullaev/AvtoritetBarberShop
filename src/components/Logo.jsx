export function ScissorsIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={className} aria-hidden="true">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <a href="#top" className="flex items-center gap-3">
      <span className="w-10 h-10 rounded-full bg-red text-white flex items-center justify-center">
        <ScissorsIcon className="w-5 h-5" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-lg tracking-wide ${light ? 'text-paper' : 'text-ink'}`}>AVTORITET</span>
        <span className="block text-[10px] tracking-[0.35em] text-red font-semibold mt-1">BARBER SHOP</span>
      </span>
    </a>
  );
}
