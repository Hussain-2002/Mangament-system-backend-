const express = require("express");
const Purchase = require("../models/Purchase");
const Sale = require("../models/Sale");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/summary", auth, async (req, res) => {
  try {
    const purchases = await Purchase.find({ userId: req.userId });
    const sales = await Sale.find({ userId: req.userId });

    const totalPurchase = purchases.reduce(
      (sum, p) => sum + p.totalAmount,
      0
    );

    const totalSales = sales.reduce(
      (sum, s) => sum + s.totalAmount,
      0
    );

    const profit = totalSales - totalPurchase;

    res.json({
      totalPurchase,
      totalSales,
      profit,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
