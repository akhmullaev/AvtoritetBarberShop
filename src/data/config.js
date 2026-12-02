// Редактируемые данные сайта. Меняйте значения здесь.

export const BOOKING_URL = 'https://n770457.alteg.io/company/723983/personal/menu?o=';

export const SITE = {
  name: 'Avtoritet Barber Shop',
  address: 'Ташкент, адрес уточнить',
  phone: 'Телефон уточнить',
  instagram: '',
  hours: 'График уточнить',
  mapUrl: '',
};

// Услуги из Altegio (категория «Шеф Барбер»)
export const services = [
  { name: 'Премиум стрижка', duration: '1 ч', price: '200 000 so’m' },
  { name: 'Моделирование бороды', duration: '30 мин', price: '150 000 so’m' },
  { name: 'Королевское бритьё', duration: '30 мин', price: '150 000 so’m' },
  { name: 'Камуфляж (с хной)', duration: '15 мин', price: '70 000 so’m' },
  { name: 'Камуфляж (American Crew)', duration: '15 мин', price: '100 000 so’m' },
  { name: 'Сухое моделирование бороды', duration: '15 мин', price: '100 000 so’m' },
  { name: 'День жениха', duration: '2 ч', price: '1 300 000 so’m' },
];

// Галерея: type = 'haircut' | 'beard'. Фото кладите в public/photos/... с указанным именем файла.
export const gallery = [
  { type: 'haircut', name: 'Fade', desc: 'Плавный переход от короткого к длинному, классика для любого образа.', img: '/photos/haircuts/fade.jpg' },
  { type: 'haircut', name: 'Low fade', desc: 'Низкий переход почти незаметен, аккуратно и сдержанно.', img: '/photos/haircuts/low-fade.jpg' },
  { type: 'haircut', name: 'Mid fade', desc: 'Переход на уровне висков, самый популярный вариант.', img: '/photos/haircuts/mid-fade.jpg' },
  { type: 'haircut', name: 'High fade', desc: 'Высокий переход и контрастная верхняя часть.', img: '/photos/haircuts/high-fade.jpg' },
  { type: 'haircut', name: 'Taper', desc: 'Аккуратное сужение к шее и вискам.', img: '/photos/haircuts/taper.jpg' },
  { type: 'haircut', name: 'Textured crop', desc: 'Короткая текстурная стрижка, которую легко укладывать.', img: '/photos/haircuts/textured-crop.jpg' },
  { type: 'haircut', name: 'Buzz cut', desc: 'Машинка на одну длину, минимум ухода.', img: '/photos/haircuts/buzz-cut.jpg' },
  { type: 'haircut', name: 'Классика с пробором', desc: 'Строгий боковой пробор для делового образа.', img: '/photos/haircuts/side-part.jpg' },
  { type: 'haircut', name: 'Помпадур', desc: 'Объём спереди и аккуратная укладка назад.', img: '/photos/haircuts/pompadour.jpg' },
  { type: 'haircut', name: 'Modern mullet', desc: 'Современная версия с короткими висками.', img: '/photos/haircuts/mullet.jpg' },
  { type: 'haircut', name: 'Кудрявые волосы', desc: 'Стрижка под кудри с сохранением формы.', img: '/photos/haircuts/curly.jpg' },
  { type: 'beard', name: 'Полная борода', desc: 'Ухоженная форма, контур и уход.', img: '/photos/beards/beard-full.jpg' },
  { type: 'beard', name: 'Стильная щетина', desc: 'Ровная короткая щетина по контуру лица.', img: '/photos/beards/beard-stubble.jpg' },
  { type: 'beard', name: 'Бородка', desc: 'Акцент на подбородке, чистые линии.', img: '/photos/beards/goatee.jpg' },
  { type: 'beard', name: 'Короткая борода', desc: 'Чёткий контур и аккуратная длина.', img: '/photos/beards/beard-short.jpg' },
  { type: 'beard', name: 'Королевское бритьё', desc: 'Бритьё опасной бритвой с горячим полотенцем.', img: '/photos/beards/royal-shave.jpg' },
];

// Мастера из Altegio, доступные для записи
export const barbers = [
  { name: 'Шахзод', role: 'Барбер', reviews: 283, initials: 'Ш' },
  { name: 'Мухаммад', role: 'Барбер', reviews: 54, initials: 'М' },
  { name: 'Habib', role: 'Шеф-барбер', reviews: 14, initials: 'H' },
];

export const faq = [
  { q: 'Как записаться?', a: 'Нажмите «Записаться» — откроется онлайн-запись. Выберите услугу, мастера, дату и время.' },
  { q: 'Можно ли выбрать мастера?', a: 'Да. На этапе записи можно выбрать конкретного мастера или «Любой специалист».' },
  { q: 'Сколько длится стрижка?', a: 'Премиум стрижка занимает около 1 часа, моделирование бороды и бритьё — около 30 минут.' },
  { q: 'Можно ли отменить запись?', a: 'Условия отмены уточняйте у администратора по телефону.' },
];
