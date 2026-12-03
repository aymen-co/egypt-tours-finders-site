/** Store one inquiry and return its id and creation time. */
export const createInquiry = (db, data) => {
  const { lastInsertRowid } = db
    .prepare(
      `INSERT INTO inquiries (tour_id, name, email, phone, message, travel_date, travelers)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      data.tourId,
      data.name,
      data.email,
      data.phone,
      data.message,
      data.travelDate,
      data.travelers,
    );
  return db
    .prepare('SELECT id, created_at AS createdAt FROM inquiries WHERE id = ?')
    .get(lastInsertRowid);
};
