import { BOOKING_URL } from '../data/config.js';

export default function BookButton({ className = '', children = 'Записаться' }) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center px-7 py-3.5 bg-ink text-paper text-sm font-semibold tracking-widest uppercase rounded-full transition-all duration-300 hover:bg-red hover:-translate-y-0.5 active:scale-95 ${className}`}
    >
      {children}
    </a>
  );
}
