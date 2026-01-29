
const mongoose = require("mongoose");

const DealSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  access: { type: String, enum: ["public", "locked"] }
});

module.exports = mongoose.model("Deal", DealSchema);
