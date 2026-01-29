
const mongoose = require("mongoose");

const ClaimSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  dealId: mongoose.Schema.Types.ObjectId,
  status: { type: String, enum: ["pending", "approved"], default: "pending" }
});

module.exports = mongoose.model("Claim", ClaimSchema);
