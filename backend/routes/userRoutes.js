const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.post("/", auth, async (req, res) => {
  const user = new User(req.body);
  const saved = await user.save();
  res.json(saved);
});

router.delete("/:id", auth, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;