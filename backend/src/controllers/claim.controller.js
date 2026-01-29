const Claim = require("../models/Claim");
const Deal = require("../models/Deal");

exports.claimDeal = async (req, res) => {
  try {
    const { dealId } = req.body;

    const deal = await Deal.findById(dealId);
    if (!deal) {
      return res.status(404).json({ message: "Deal not found" });
    }

    if (deal.access === "locked" && req.user.role !== "verified") {
      return res.status(403).json({
        message: "You are not eligible to claim this deal",
      });
    }

    const claim = new Claim({
      userId: req.user.id,
      dealId: deal._id,
      status: "pending",
    });

    await claim.save();

    res.status(201).json({ message: "Deal claimed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ userId: req.user.id }).populate("dealId");
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};