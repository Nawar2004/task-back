
const { Sequelize } = require("sequelize");
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,   // اسم قاعدة البيانات
  process.env.DB_USER,   // المستخدم (عادة postgres)
  process.env.DB_PASS,   // كلمة السر
  {
    host: process.env.DB_HOST, // عادة localhost
    dialect: "postgres",
    logging: false,            // لتعطيل سجل SQL
  }
);

module.exports = sequelize;
