const U = 'https://egypttoursfinders.com/wp-content/uploads/2025/07/';
export const site = {
  name: 'Egypt Tours Finders',
  phone: '01010545015',
  email: 'info@egypttoursfinders.com',
  logo: 'https://egypttoursfinders.com/wp-content/uploads/2025/07/cropped-logo-e1751872001415.png',
  hero: U + 'caption-7.jpg',
  promo: U + 'aaa.webp',
};
export const nav = [
  ['Home', 'index.html'], ['Categories', 'tours.html'], ['About', 'about.html'], ['Contact', 'contact.html'],
];
export const destinations = [
  ['Hurghada', '1 Tour', U + '67ecba3b5773a43e94a0efbfa18ba26f-400x400.jpg'],
  ['Luxor', '12 Tour', U + '229858352_3776846365750622_7952910103195797333_n-400x400.jpg'],
  ['Aswan', '11 Tour', U + 'axp-photography-4H_ByXLFDaE-unsplash-scaled-1-400x400.jpg'],
];
export const tours = [
  ['(4 Night/ 5 Days) Nile Cruise Luxor – Aswan )', 644, '5 days 4 nights', '134100_643fdff731789-900x600.jpg'],
  ['(3 Night/ 4 Days) Aswan – Luxor', 580, '4 days 3 nights', 'cruise1-900x600.jpg'],
  ['Hot balloon Luxor', 30, '45 minutes', 'Hot-balloon-Luxor-900x600.jpeg'],
  ['Upper Egypt 3 days luxor', 399, '3 days', 'Upper-Egypt-3-days-luxor-1-900x600.png'],
  ['Upper Egypt 3 Days Aswan Tour – Explore the Timeless Treasures of Egypt', 399, '3 days', 'Upper-Egypt-3-days-Aswan-900x600.jpg'],
  ['(2 Night/ 3 Days) Nile Cruise Aswan – Luxor)', 275, '3 days 2 Night', 'cruise-900x600.jpg'],
  ['Private Tour of Philae Temple with Sound and Light Show in Aswan', 58, '3 Hours', 'Private-Tour-of-Philae-Temple-with-Sound-and-Light-Show-in-Aswan-1-900x600.jpg'],
  ['Private Aswan Airport Transfer To Hotel', 10, '3 Hours', '2025_06_30_07_54_IMG_5658-frame-at-0m0s-900x600.jpg'],
].map(([title, price, duration, img]) => ({ title, price, duration, img: U + img }));
export const moreTours = [
  ['Your Journey to Kalabsha Temple Starts Here – Explore the Hidden Treasures of Nubia!', 51, '1 hour'],
  ['The Hiddien Jewel', 65, ''],
  ['Aswan Luxor Joining Tour', 30, '7hours'],
  ['Explore Banana Island in Luxor: Felucca Ride Experience', 15, '2 - 3hours'],
  ['Secrets of West Bank in Luxor', 140, '2 day'],
  ['Philae Temple, Unfinished Obelisk and High Dam', 89, '1 day'],
  ['tour of the East Bank in Luxor', 110, '1 day'],
  ['Full day luxor', 199, '1 day'],
  ['Abu Simbel: A magical adventure in the land of the Nile.', 111, '3 Hours'],
  ['Explore the charm of the Nubian village.', 40, '3 Hours'],
  ['Luxor to Hurghada Travel Package – Private Car + Hotel Included', 120, '3 Hours'],
].map(([title, price, duration]) => ({ title, price, duration, img: '' }));
export const testimonials = [
  ['An incredible experience from start to finish! The team at Egypt Tours Finders made our trip smooth and unforgettable. Highly recommended!'],
  ['From the pyramids to the Nile cruise, everything was perfectly planned. Professional guides and top-notch service!'],
  ['The best travel company in Egypt! Friendly staff, great communication, and amazing memories that will last forever.'],
];
