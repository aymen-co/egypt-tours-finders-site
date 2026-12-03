// Central place for the client's contact details, brand assets and navigation.
const UPLOADS = 'https://egypttoursfinders.com/wp-content/uploads/2025/07/';

/** Build a full URL for an image stored in the client's WordPress uploads folder. */
export const upload = (file) => UPLOADS + file;

export const site = {
  name: 'Egypt Tours Finders',
  phone: '01010545015',
  email: 'info@egypttoursfinders.com',
  logo: upload('cropped-logo-e1751872001415.png'),
  hero: upload('caption-7.jpg'),
  promo: upload('aaa.webp'),
};

/** Extra phone numbers listed on the contact page. */
export const contactPhones = ['+201010545015', '+201223649501'];

export const nav = [
  { label: 'Home', href: 'index.html' },
  { label: 'Categories', href: 'tours.html' },
  { label: 'About', href: 'about.html' },
  { label: 'Contact', href: 'contact.html' },
];
