let bookings = []; // Temporary storage

export const createBooking = (req, res) => {
  const { ticket_id, customer_name, customer_mobileNo, number_of_tickets } = req.body;

  const newBooking = { ticket_id, customer_name, customer_mobileNo, number_of_tickets };
  bookings.push(newBooking);
  res.status(201).json({ message: "Ticket booked successfully!" });
};

export const getAllBookings = (req, res) => {
  res.status(200).json(bookings);
};
