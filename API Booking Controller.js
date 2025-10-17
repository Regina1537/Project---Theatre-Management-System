let bookings = []; // Temporary in-memory array

export const createBooking = (req, res) => {
  const { name, email, showName, date, tickets } = req.body;
  const newBooking = { name, email, showName, date, tickets };
  bookings.push(newBooking);
  res.status(201).json({ message: "Booking successful!" });
};

export const getAllBookings = (req, res) => {
  res.status(200).json(bookings);
};
