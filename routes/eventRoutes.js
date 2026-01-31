const express = require("express");
const Event = require("../models/Event");

const router = express.Router();

// Create event
router.post("/", async (req, res) => {
  const event = await Event.create(req.body);
  res.json(event);
});

// Get all events
router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// Get single event
router.get("/:id", async (req, res) => {
  const event = await Event.findById(req.params.id);
  res.json(event);
});

module.exports = router;
