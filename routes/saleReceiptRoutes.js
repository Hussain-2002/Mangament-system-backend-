const express = require("express");
const PDFDocument = require("pdfkit");
const Sale = require("../models/Sale");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/receipt/:id", auth, async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id);
    if (!sale) return res.status(404).json({ message: "Sale not found" });

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=sale-receipt-${sale._id}.pdf`
    );

    doc.pipe(res);

    // HEADER
    doc
      .fontSize(20)
      .text("SALE RECEIPT", { align: "center" })
      .moveDown();

    // COMPANY INFO
    doc
      .fontSize(12)
      .text("Business Name: Moiz Store")
      .text("Address: Local Market")
      .text("Phone: 9XXXXXXXXX")
      .moveDown();

    // SALE DETAILS
    doc
      .fontSize(14)
      .text("Receipt Details", { underline: true })
      .moveDown(0.5);

    doc
      .fontSize(12)
      .text(`Category: ${sale.category}`)
      .text(`Description: ${sale.description || "-"}`)
      .text(`Amount: ₹ ${sale.totalAmount}`)
      .text(`Date: ${new Date(sale.date).toLocaleDateString()}`)
      .moveDown();

    // FOOTER
    doc
      .fontSize(12)
      .text("Thank you for your business!", { align: "center" });

    doc.end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
