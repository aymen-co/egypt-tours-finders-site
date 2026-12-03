import { site, contactPhones } from '../config/site.mjs';
import { page } from '../templates/layout.mjs';

export const contactPage = () =>
  page(
    'contact.html',
    'Contact',
    `
<div class="wrap prose"><h2>Contact information</h2>
<p>We’d love to hear from you and help you start your journey through Egypt with Us</p>
<ul class="contact"><li>✉ ${site.email}</li>${contactPhones.map((phone) => `<li>☎ ${phone}</li>`).join('')}<li>⌖ Egypt</li></ul>
<h3>Send an inquiry</h3>
<form id="inquiry-form" class="inquiry">
  <label>Name<input name="name" required minlength="2" maxlength="100" autocomplete="name"></label>
  <label>Email<input name="email" type="email" required autocomplete="email"></label>
  <label>Phone (optional)<input name="phone" type="tel" autocomplete="tel"></label>
  <label>Tour (optional)<select name="tourId"><option value="">Any tour</option></select></label>
  <label>Travel date (optional)<input name="travelDate" type="date"></label>
  <label>Travelers (optional)<input name="travelers" type="number" min="1" max="50"></label>
  <label class="wide-field">Message<textarea name="message" rows="5" required minlength="10" maxlength="2000"></textarea></label>
  <button class="btn brown" type="submit">Send inquiry</button>
  <p class="form-status" role="status"></p>
</form></div>`,
  );
