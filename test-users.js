
const sequelize = require("./config/db");
const User = require("./models/user");
const jwt = require("jsonwebtoken");
require("dotenv").config();

(async () => {
  try {
    // 🔹 الاتصال بالـ DB
    await sequelize.authenticate();
    console.log("✅ تم الاتصال بقاعدة البيانات بنجاح!");
    
    // 🔹 إنشاء جدول User إذا ما موجود
    await User.sync({ alter: true });

    // 🔹 تسجيل مستخدمين للتاسك
    const admin = await User.create({
      username: "admin_user",
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
    });

    const normalUser = await User.create({
      username: "normal_user",
      email: "user@example.com",
      password: "user123",
      role: "user",
    });

    console.log("✅ تم تسجيل المستخدمين بنجاح!");

    // 🔹 تسجيل دخول للمستخدمين وإنشاء JWT
    const users = [admin, normalUser];

    users.forEach(user => {
      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );
      console.log(`🔑 JWT لـ ${user.username}: ${token}`);
    });

    // بعد الاختبار، أغلق الاتصال بالـ DB
    await sequelize.close();
  } catch (err) {
    console.error("❌ خطأ:", err);
  }
})();
