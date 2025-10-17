import React, { useState } from "react";
import axios from "axios";
import "./BookingForm.css";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    ticket_id: "",
    customer_name: "",
    customer_mobileNo: "",
    number_of_tickets: "",
    theatre_name: "",
    show_time: "",
    booking_status: "Confirmed",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/api/bookings", formData);
      alert("🎫 Booking added successfully!");
      console.log(response.data);
      setFormData({
        ticket_id: "",
        customer_name: "",
        customer_mobileNo: "",
        number_of_tickets: "",
        theatre_name: "",
        show_time: "",
        booking_status: "Confirmed",
      });
    } catch (error) {
      console.error(error);
      alert("❌ Error adding booking. Please try again.");
    }
  };

  return (
    <div className="booking-container">
      <h2>🎟️ Add Ticket Booking</h2>
      <form onSubmit={handleSubmit}>
        <label>Ticket ID</label>
        <input
          type="text"
          name="ticket_id"
          value={formData.ticket_id}
          onChange={handleChange}
          required
        />

        <label>Customer Name</label>
        <input
          type="text"
          name="customer_name"
          value={formData.customer_name}
          onChange={handleChange}
          required
        />

        <label>Mobile Number</label>
        <input
          type="text"
          name="customer_mobileNo"
          value={formData.customer_mobileNo}
          onChange={handleChange}
          required
        />

        <label>Number of Tickets</label>
        <input
          type="number"
          name="number_of_tickets"
          value={formData.number_of_tickets}
          onChange={handleChange}
          required
        />

        <label>Theatre Name</label>
        <input
          type="text"
          name="theatre_name"
          value={formData.theatre_name}
          onChange={handleChange}
          placeholder="PVR Cinemas, Screen 1"
          required
        />

        <label>Show Time</label>
        <input
          type="text"
          name="show_time"
          value={formData.show_time}
          onChange={handleChange}
          placeholder="7:00 PM"
          required
        />

        <label>Booking Status</label>
        <select
          name="booking_status"
          value={formData.booking_status}
          onChange={handleChange}
        >
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <button type="submit">Submit Booking</button>
      </form>
    </div>
  );
};
export default BookingForm ;

