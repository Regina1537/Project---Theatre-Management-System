import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>🎭 PVR Cinemas - Theatre Management System</h1>
        <p>Welcome, Admin! Manage all bookings and services easily.</p>
      </header>

      <div className="nav-section">
        <div className="nav-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
            alt="Book Ticket"
          />
          <h3>Book Ticket</h3>
          <p>Enter customer ticket booking information.</p>
          <Link to="/booking" className="nav-btn">
            Go to Booking
          </Link>
        </div>

        <div className="nav-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1077/1077012.png"
            alt="Customer List"
          />
          <h3>Customer List</h3>
          <p>View all customers who have booked tickets.</p>
          <Link to="/customers" className="nav-btn">
            View Customers
          </Link>
        </div>

        <div className="nav-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2921/2921822.png"
            alt="Canteen"
          />
          <h3>Canteen Management</h3>
          <p>Manage snacks, beverages, and canteen orders.</p>
          <Link to="/canteen" className="nav-btn">
            Go to Canteen
          </Link>
        </div>
      </div>

      <footer className="home-footer">
        <p>© 2025 PVR Cinemas | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default Home;