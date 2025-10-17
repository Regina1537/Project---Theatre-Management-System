import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <header className="navbar">
          <h2>Theatre Management System 🎭</h2>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/booking">Add Booking</Link>
            <Link to="/bookings">View Bookings</Link>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/booking" element={<BookingForm />} />
            <Route path="/bookings" element={<BookingList />} />
          </Routes>
          <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/customers" element={<Customer />} />
        <Route path="/canteen" element={<Canteen />} />
      </Routes>
        </main>

        <footer className="footer">
          <p>© 2025 PVR Cinemas | All Rights Reserved</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
