const jwt = require("jsonwebtoken");
require("dotenv").config();

// للتحقق من وجود التوكن وصلاحيته
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "مطلوب تسجيل الدخول" });

  const token = authHeader.split(" ")[1]; // Bearer token
  if (!token) return res.status(401).json({ error: "توكن مفقود" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // نحفظ بيانات المستخدم بالـ request
    next();
  } catch (err) {
    res.status(401).json({ error: "توكن غير صالح" });
  }
};

// للتحقق من الدور admin
const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "غير مسموح بالدخول" });
  }
  next();
};

module.exports = { authenticate, authorizeAdmin };
