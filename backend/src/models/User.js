
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["verified", "unverified"], default: "unverified" }
});

module.exports = mongoose.model("User", UserSchema);
