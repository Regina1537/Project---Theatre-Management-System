import express from "express";
import { createBooking, getAllBookings } from "../controllers/bookingController.js";

const router = express.Router();

// POST = Create booking (from booking form)
router.post("/", createBooking);

// GET = Fetch all bookings (for admin view)
router.get("/", getAllBookings);

export default router;
