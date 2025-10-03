const axios = require("axios");
const User = require("./models/user");
const jwt = require("jsonwebtoken");
const sequelize = require("./config/db");
require("dotenv").config();

const baseURL = `http://localhost:${process.env.PORT || 5000}/users`;

(async () => {
  try {
    // 🔹 الاتصال بقاعدة البيانات
    await sequelize.authenticate();
    console.log("✅ تم الاتصال بقاعدة البيانات!");

    // 🔹 جلب المستخدمين للتوكن
    const adminUser = await User.findOne({ where: { role: "admin" } });
    const normalUser = await User.findOne({ where: { role: "user" } });

    // 🔹 توليد JWT مباشر
    const adminToken = jwt.sign({ id: adminUser.id, role: adminUser.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
    const userToken = jwt.sign({ id: normalUser.id, role: normalUser.role }, process.env.JWT_SECRET, { expiresIn: "1h" });

    // 🔹 تجربة Admin Access (GET /users)
    console.log("🔹 تجربة Admin Access (يجب أن يرجع كل المستخدمين)");
    const adminResponse = await axios.get(baseURL, { headers: { Authorization: `Bearer ${adminToken}` } });
    console.log(adminResponse.data);

    // 🔹 تجربة User Access (GET /users)
    console.log("\n🔹 تجربة User Access (يجب يعطي 403)");
    try {
      await axios.get(baseURL, { headers: { Authorization: `Bearer ${userToken}` } });
    } catch (err) {
      console.log("❌ Error:", err.response.status, err.response.data);
    }

    // 🔹 تجربة تحديث البروفايل (PUT /users/:id)
    console.log("\n🔹 تجربة تحديث البروفايل للـ user");
    const updateResponse = await axios.put(`${baseURL}/${normalUser.id}`, 
      { username: "updated_user" }, 
      { headers: { Authorization: `Bearer ${userToken}` } }
    );
    console.log(updateResponse.data);

    // 🔹 تجربة حذف مستخدم آخر (DELETE /users/:id)
    console.log("\n🔹 تجربة حذف مستخدم آخر بالـ user (يجب يعطي خطأ)");
    try {
      await axios.delete(`${baseURL}/${adminUser.id}`, 
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
    } catch (err) {
      console.log("❌ Error:", err.response.status, err.response.data);
    }

  } catch (err) {
    console.log("❌ Error:", err.message);
  } finally {
    await sequelize.close();
  }
})();
