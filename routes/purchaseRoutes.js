const express = require("express");
const Purchase = require("../models/Purchase");
const auth = require("../middleware/auth");

const router = express.Router();

// ADD PURCHASE
router.post("/add", auth, async (req, res) => {
  try {
    const purchase = new Purchase({
      userId: req.userId,
      category: req.body.category,
      description: req.body.description,
      totalAmount: req.body.totalAmount,
      date: req.body.date
    });

    await purchase.save();
    res.json(purchase);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET PURCHASES
router.get("/", auth, async (req, res) => {
  const purchases = await Purchase.find({ userId: req.userId });
  res.json(purchases);
});

module.exports = router;
