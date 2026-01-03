const mongoose = require("mongoose");

const PurchaseSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  category: String,
  description: String,
  totalAmount: Number,
  date: Date
}, { timestamps: true });

module.exports = mongoose.model("Purchase", PurchaseSchema);
