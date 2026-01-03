const express = require("express");
const PDFDocument = require("pdfkit");
const Sale = require("../models/Sale");
const auth = require("../middleware/auth");

const router = express.Router();

/* =======================
   ADD SALE
======================= */
router.post("/add", auth, async (req, res) => {
  try {
    const sale = new Sale({
      userId: req.userId,
      category: req.body.category,
      description: req.body.description,
      totalAmount: req.body.totalAmount,
      date: req.body.date,
    });

    await sale.save();
    res.json(sale);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =======================
   GET SALES
======================= */
router.get("/", auth, async (req, res) => {
  const sales = await Sale.find({ userId: req.userId });
  res.json(sales);
});

/* =======================
   DOWNLOAD SALE RECEIPT
======================= */
router.get("/receipt/:id", auth, async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id);
    if (!sale) {
      return res.status(404).json({ message: "Sale not found" });
    }

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=sale-receipt-${sale._id}.pdf`
    );

    doc.pipe(res);

    // HEADER
    doc.fontSize(20).text("SALE RECEIPT", { align: "center" });
    doc.moveDown();

    // BUSINESS DETAILS
    doc.fontSize(12).text("Business Name: Moiz Store");
    doc.text("Location: Local Market");
    doc.text("Contact: 9XXXXXXXXX");
    doc.moveDown();

    // SALE DETAILS
    doc.fontSize(14).text("Receipt Details", { underline: true });
    doc.moveDown(0.5);

    doc.fontSize(12).text(`Category: ${sale.category}`);
    doc.text(`Description: ${sale.description || "-"}`);
    doc.text(`Amount: ₹ ${sale.totalAmount}`);
    doc.text(`Date: ${new Date(sale.date).toLocaleDateString()}`);

    doc.moveDown();
    doc.text("Thank you for your business!", { align: "center" });

    doc.end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
