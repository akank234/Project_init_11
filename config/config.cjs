require("dotenv").config();
const { DOT_ENV } = require("../config.env.ts");
console.log("DB NAME FROM ENV:", DOT_ENV.dbName);
module.exports = {
  development: {
    username: DOT_ENV.dbUserName,
    password: DOT_ENV.dbPassword,
    database: DOT_ENV.dbName,
    host: DOT_ENV.dbHost,
    dialect: "postgres",
  },
};
