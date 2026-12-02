import BookButton from './BookButton.jsx';

export default function MobileBookBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 p-4 bg-paper/95 backdrop-blur shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <BookButton className="w-full">Записаться</BookButton>
    </div>
  );
}
