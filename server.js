const express = require("express");
const app = express();
require("dotenv").config();
const sequelize = require("./config/db");

// فورمات JSON
app.use(express.json());

// استيراد الراوتات
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");

// راوتات
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/users", userRoutes);

// اختبار السيرفر
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// مزامنة قاعدة البيانات وتشغيل السيرفر
const PORT = process.env.PORT || 5000;
sequelize.sync({ alter: true }) // يضمن أن الجداول جاهزة
  .then(() => {
    console.log("✅ تم الاتصال بقاعدة البيانات بنجاح!");
    console.log("✅ الجداول جاهزة!");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error("❌ خطأ بقاعدة البيانات:", err);
  });
