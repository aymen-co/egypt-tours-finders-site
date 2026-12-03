import { site, contactPhones } from '../config/site.mjs';
import { page } from '../templates/layout.mjs';

export const contactPage = () =>
  page(
    'contact.html',
    'Contact',
    `
<div class="wrap prose"><h2>Contact information</h2>
<p>We’d love to hear from you and help you start your journey through Egypt with Us</p>
<ul class="contact"><li>✉ ${site.email}</li>${contactPhones.map((phone) => `<li>☎ ${phone}</li>`).join('')}<li>⌖ Egypt</li></ul></div>`,
  );
