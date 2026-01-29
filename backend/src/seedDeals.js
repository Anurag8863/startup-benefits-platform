const mongoose = require("mongoose");
const Deal = require("./models/Deal");

mongoose
  .connect("mongodb://localhost:27017/startup-benefits")
  .then(async () => {
    console.log("MongoDB connected for seeding");

    await Deal.deleteMany();

    await Deal.insertMany([
      {
        title: "AWS Credits",
        description: "Free AWS credits for startups",
        category: "Cloud",
        access: "public",
      },
      {
        title: "Notion Startup Pack",
        description: "Premium Notion for startups",
        category: "Productivity",
        access: "locked",
      },
      {
        title: "HubSpot Marketing Tools",
        description: "Marketing automation suite",
        category: "Marketing",
        access: "locked",
      },
    ]);

    console.log("Deals seeded successfully");
    process.exit();
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });