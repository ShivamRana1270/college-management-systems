import mongoose from "mongoose";

const feeSchema = new mongoose.Schema({
 
  studentName: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  paymentMode: {
    type: String,
    enum: ["Cash", "UPI", "Bank", "Card"],
    default: "Cash"
  },
  date: {
    type: Date,
    default: Date.now
  },
  annualFees:{
    type:Number,
    required:true
  }
}, { timestamps: true });

export default mongoose.model("Fee", feeSchema);
