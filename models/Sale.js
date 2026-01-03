const mongoose = require("mongoose");

const SaleSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  category: String,
  description: String,
  totalAmount: Number,
  date: Date
}, { timestamps: true });

module.exports = mongoose.model("Sale", SaleSchema);
