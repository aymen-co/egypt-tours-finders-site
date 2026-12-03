/** Location / date / check-out search form. Static for now: the submit is a placeholder. */
export const searchBox = `
<form class="search" onsubmit="return false">
  <div class="field"><label>Location</label><select><option value="">Where are you going?</option><option>Aswan</option><option>Hurghada</option><option>Luxor</option></select></div>
  <div class="field"><label>Date</label><input type="date"></div>
  <div class="field"><label>Check out</label><input type="date"></div>
  <button class="btn brown">Search</button>
</form>`;
