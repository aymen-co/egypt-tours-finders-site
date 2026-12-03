import { upload } from '../config/site.mjs';

/** Tours with their own photo, used in the home page grid. */
export const tours = [
  {
    title: '(4 Night/ 5 Days) Nile Cruise Luxor – Aswan )',
    price: 644,
    duration: '5 days 4 nights',
    image: upload('134100_643fdff731789-900x600.jpg'),
  },
  {
    title: '(3 Night/ 4 Days) Aswan – Luxor',
    price: 580,
    duration: '4 days 3 nights',
    image: upload('cruise1-900x600.jpg'),
  },
  {
    title: 'Hot balloon Luxor',
    price: 30,
    duration: '45 minutes',
    image: upload('Hot-balloon-Luxor-900x600.jpeg'),
  },
  {
    title: 'Upper Egypt 3 days luxor',
    price: 399,
    duration: '3 days',
    image: upload('Upper-Egypt-3-days-luxor-1-900x600.png'),
  },
  {
    title: 'Upper Egypt 3 Days Aswan Tour – Explore the Timeless Treasures of Egypt',
    price: 399,
    duration: '3 days',
    image: upload('Upper-Egypt-3-days-Aswan-900x600.jpg'),
  },
  {
    title: '(2 Night/ 3 Days) Nile Cruise Aswan – Luxor)',
    price: 275,
    duration: '3 days 2 Night',
    image: upload('cruise-900x600.jpg'),
  },
  {
    title: 'Private Tour of Philae Temple with Sound and Light Show in Aswan',
    price: 58,
    duration: '3 Hours',
    image: upload('Private-Tour-of-Philae-Temple-with-Sound-and-Light-Show-in-Aswan-1-900x600.jpg'),
  },
  {
    title: 'Private Aswan Airport Transfer To Hotel',
    price: 10,
    duration: '3 Hours',
    image: upload('2025_06_30_07_54_IMG_5658-frame-at-0m0s-900x600.jpg'),
  },
];

/** Additional tours for the listing page. They have no photo yet. */
export const moreTours = [
  {
    title: 'Your Journey to Kalabsha Temple Starts Here – Explore the Hidden Treasures of Nubia!',
    price: 51,
    duration: '1 hour',
    image: '',
  },
  { title: 'The Hiddien Jewel', price: 65, duration: '', image: '' },
  { title: 'Aswan Luxor Joining Tour', price: 30, duration: '7hours', image: '' },
  {
    title: 'Explore Banana Island in Luxor: Felucca Ride Experience',
    price: 15,
    duration: '2 - 3hours',
    image: '',
  },
  { title: 'Secrets of West Bank in Luxor', price: 140, duration: '2 day', image: '' },
  {
    title: 'Philae Temple, Unfinished Obelisk and High Dam',
    price: 89,
    duration: '1 day',
    image: '',
  },
  { title: 'tour of the East Bank in Luxor', price: 110, duration: '1 day', image: '' },
  { title: 'Full day luxor', price: 199, duration: '1 day', image: '' },
  {
    title: 'Abu Simbel: A magical adventure in the land of the Nile.',
    price: 111,
    duration: '3 Hours',
    image: '',
  },
  { title: 'Explore the charm of the Nubian village.', price: 40, duration: '3 Hours', image: '' },
  {
    title: 'Luxor to Hurghada Travel Package – Private Car + Hotel Included',
    price: 120,
    duration: '3 Hours',
    image: '',
  },
];
