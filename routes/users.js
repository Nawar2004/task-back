const express = require("express");
const router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const { authenticate, authorizeAdmin } = require("../middleware/authMiddleware");

// GET كل المستخدمين (admin فقط)
router.get("/", authenticate, authorizeAdmin, async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ["password"] } });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET مستخدم واحد
router.get("/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.role !== "admin" && req.user.id != id) 
      return res.status(403).json({ error: "غير مسموح" });

    const user = await User.findByPk(id, { attributes: { exclude: ["password"] } });
    if (!user) return res.status(404).json({ error: "المستخدم غير موجود" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT لتحديث مستخدم
router.put("/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.role !== "admin" && req.user.id != id) 
      return res.status(403).json({ error: "غير مسموح" });

    const { username, email, password, role } = req.body;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ error: "المستخدم غير موجود" });

    if (username) user.username = username;
    if (email) user.email = email;
    if (password) user.password = await bcrypt.hash(password, 10);
    if (role && req.user.role === "admin") user.role = role;

    await user.save();
    res.json({ message: "تم تحديث المستخدم", user: { id: user.id, username: user.username, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE مستخدم (admin فقط)
router.delete("/:id", authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ error: "المستخدم غير موجود" });

    await user.destroy();
    res.json({ message: "تم حذف المستخدم" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
