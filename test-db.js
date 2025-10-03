
const sequelize = require("./config/db");

sequelize.authenticate()
  .then(() => console.log("تم الاتصال بقاعدة البيانات بنجاح!"))
  .catch(err => console.log("خطأ بالاتصال:", err));
