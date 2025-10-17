import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Customer.css";

const Customer = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/bookings");
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      alert("❌ Failed to fetch bookings. Please check your backend connection.");
    }
  };

  return (
    <div className="customer-list-container">
      <h2>🎫 Booked Ticket Details</h2>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table className="booking-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Ticket ID</th>
              <th>Customer Name</th>
              <th>Mobile No</th>
              <th>Number of Tickets</th>
              <th>Theatre</th>
              <th>Show Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={booking._id}>
                <td>{index + 1}</td>
                <td>{booking.ticket_id}</td>
                <td>{booking.customer_name}</td>
                <td>{booking.customer_mobileNo}</td>
                <td>{booking.number_of_tickets}</td>
                <td>{booking.theatre_name}</td>
                <td>{booking.show_time}</td>
                <td
                  className={
                    booking.booking_status === "Confirmed" ? "status-confirmed" : "status-cancelled"
                  }
                >
                  {booking.booking_status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Customer;