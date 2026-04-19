const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let donors = [];

// Home
app.get("/", (req, res) => {
  res.send("API is working 🚀");
});

// Add donor
app.post("/donor", (req, res) => {
  const { name, bloodGroup, city, phone } = req.body;

  const donor = {
    name: name.trim(),
    bloodGroup: bloodGroup.trim().toLowerCase(),
    city: city.trim().toLowerCase(),
    phone: phone.trim(),
  };

  donors.push(donor);

  console.log("Saved donors:", donors);

  res.json({ message: "Donor added successfully" });
});

// Search donor
app.get("/search", (req, res) => {
  const bloodGroup = req.query.bloodGroup.trim().toLowerCase();
  const city = req.query.city.trim().toLowerCase();

  console.log("Searching:", bloodGroup, city);

  const result = donors.filter(
    (d) =>
      d.bloodGroup.includes(bloodGroup) &&
      d.city.includes(city)
  );

  console.log("Result:", result);

  res.json(result);
});

// Start server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});