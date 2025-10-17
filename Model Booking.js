import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  theatre: { type: String, required: true },
  show_image: { type: String },
  show_name: { type: String, required: true },
  customer_id: { type: String, required: true },
  tickets: { type: Number, required: true },
  seats: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ["Confirmed", "Cancelled"], 
    default: "Confirmed" 
  },
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
