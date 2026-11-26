import { tr } from './translations';

// Demo menu. Fictional restaurant with placeholder items and stock photos.
const img = (name) => `/images/${name}.jpg`;

export const demoMenu = {
  name: 'Demo Restorant',
  hours: '08:00–23:00',
  logo: '',
  groups: [
    { id: 'drinks', image: img('coffee') },
    { id: 'food', image: img('burger') },
    { id: 'mocktails', image: img('lemonade') },
  ],
  categories: [
    { id: 'hot', group: 'drinks', title: tr('Pije të Nxehta', 'Топли пијалаци', 'Hot Drinks'), image: img('coffee'), hidden: false },
    { id: 'soft', group: 'drinks', title: tr('Pije të Gazuara', 'Газирани пијалаци', 'Soft Drinks'), image: img('soft'), hidden: false },
    { id: 'water', group: 'drinks', title: tr('Ujë', 'Вода', 'Water'), image: img('water'), hidden: false },
    { id: 'smoothie', group: 'drinks', title: tr('Smoothie', 'Смути', 'Smoothies'), image: img('smoothie'), hidden: false },
    { id: 'salad', group: 'food', title: tr('Sallata', 'Салати', 'Salads'), image: img('salad'), hidden: false },
    { id: 'burger', group: 'food', title: tr('Sanduiçe & Burgera', 'Сендвичи и бургери', 'Sandwiches & Burgers'), image: img('burger'), hidden: false },
    { id: 'dessert', group: 'food', title: tr('Ëmbëlsira', 'Десерти', 'Desserts'), image: img('dessert'), hidden: false },
    { id: 'mocktail', group: 'mocktails', title: tr('Me Fruta të Freskëta', 'Со свежо овошје', 'Fresh Fruit'), image: img('mocktail'), hidden: false },
    { id: 'lemonade', group: 'mocktails', title: tr('Limonada', 'Лимонада', 'Lemonades'), image: img('lemonade'), hidden: false },
  ],
  items: [
    { id: 'i1', category: 'hot', title: tr('Espresso', 'Еспресо', 'Espresso'), description: tr('Kafe e fortë me krem të pasur.', 'Силно кафе со богата крема.', 'Strong coffee with a rich crema.'), price: 60, portion: '0.05 l', image: img('espresso'), hidden: false },
    { id: 'i2', category: 'hot', title: tr('Cappuccino', 'Капучино', 'Cappuccino'), description: tr('Espresso, qumësht i nxehtë dhe shkumë.', 'Еспресо, топло млеко и пена.', 'Espresso, warm milk and foam.'), price: 90, portion: '0.20 l', image: img('latte'), hidden: false },
    { id: 'i3', category: 'hot', title: tr('Çaj mali', 'Планински чај', 'Mountain Tea'), description: tr('Çaj aromatik, i shërbyer i ngrohtë.', 'Ароматичен чај, служен топол.', 'Aromatic tea, served warm.'), price: 60, portion: '0.25 l', image: img('tea'), hidden: false },
    { id: 'i4', category: 'soft', title: tr('Limonadë e gazuar', 'Лимонада со газ', 'Sparkling Lemonade'), description: tr('Limonadë e freskët me gaz.', 'Свежа лимонада со газ.', 'Fresh lemonade with fizz.'), price: 120, portion: '0.33 l', image: img('soft'), hidden: false },
    { id: 'i5', category: 'water', title: tr('Ujë mineral', 'Минерална вода', 'Mineral Water'), description: tr('Ujë mineral natyral.', 'Природна минерална вода.', 'Natural mineral water.'), price: 50, portion: '0.5 l', image: img('water'), hidden: false },
    { id: 'i6', category: 'smoothie', title: tr('Smoothie me fruta', 'Смути со овошје', 'Fruit Smoothie'), description: tr('Fruta të përziera me akull.', 'Мешано овошје со мраз.', 'Mixed fruit with ice.'), price: 150, portion: '0.35 l', image: img('smoothie'), hidden: false },
    { id: 'i7', category: 'salad', title: tr('Sallatë e gjelbër', 'Зелена салата', 'Green Salad'), description: tr('Sallatë me perime sezonale.', 'Салата со сезонско зеленчук.', 'Salad with seasonal vegetables.'), price: 180, portion: '300 g', image: img('salad'), hidden: false },
    { id: 'i8', category: 'burger', title: tr('Burger klasik', 'Класичен бургер', 'Classic Burger'), description: tr('Mish viçi, sallatë, domate dhe salcë.', 'Говедско месо, салата, домат и сос.', 'Beef, lettuce, tomato and sauce.'), price: 290, portion: '350 g', image: img('burger'), hidden: false },
    { id: 'i9', category: 'dessert', title: tr('Ëmbëlsirë me çokollatë', 'Чоколадна торта', 'Chocolate Cake'), description: tr('Ëmbëlsirë e butë me çokollatë.', 'Меки чоколадни колачи.', 'Soft chocolate cake.'), price: 160, portion: '150 g', image: img('dessert'), hidden: false },
    { id: 'i10', category: 'mocktail', title: tr('Mocktail me fruta', 'Мокотел со овошје', 'Fruit Mocktail'), description: tr('Pa alkool, me fruta të freskëta.', 'Без алкохол, со свежо овошје.', 'Alcohol-free, with fresh fruit.'), price: 170, portion: '0.40 l', image: img('mocktail'), hidden: false },
    { id: 'i11', category: 'lemonade', title: tr('Limonada e shtëpisë', 'Домашна лимонада', 'House Lemonade'), description: tr('Limonadë e bërë në shtëpi.', 'Домашна лимонада.', 'Homemade lemonade.'), price: 130, portion: '0.40 l', image: img('lemonade'), hidden: false },
  ],
};
