const express = require("express");
const Registration = require("../models/Registration");

const router = express.Router();

// Register for event
router.post("/", async (req, res) => {
  const registration = await Registration.create(req.body);
  res.json(registration);
});

// View registrations
router.get("/", async (req, res) => {
  const registrations = await Registration.find().populate("event");
  res.json(registrations);
});

// Cancel registration
router.delete("/:id", async (req, res) => {
  await Registration.findByIdAndDelete(req.params.id);
  res.json({ message: "Registration cancelled" });
});

module.exports = router;
