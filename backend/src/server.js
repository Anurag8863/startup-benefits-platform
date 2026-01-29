const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const dealRoutes = require("./routes/deal.routes");
const claimRoutes = require("./routes/claim.routes");
const authMiddleware = require("./middleware/auth.middleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/deals", dealRoutes);
app.use("/api/claims", claimRoutes);

app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});

app.get("/", (req, res) => {
  res.send("API Running");
});

mongoose
  .connect("mongodb://127.0.0.1:27017/startup-benefits")
  .then(() => {
    console.log("MongoDB connected");

    app.listen(5000, "0.0.0.0", () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => console.log(err));