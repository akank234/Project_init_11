import { Sequelize } from "sequelize";
import { DOT_ENV } from "../../config.env.ts";

const { dbPort, dbName, dbPassword, dbHost, dbUserName } = DOT_ENV;
const sequelizeInstance = () => {
  return new Sequelize(dbName, dbUserName, dbPassword, {
    host: dbHost,
    port: dbPort,
    dialect: "postgres",
    pool: {
      max: 20,
      min: 0,
      acquire: 60000,
    },
    dialectOptions: {
      useUTC: true,
    },
  });
};
export const sequelize = sequelizeInstance();

export const connectToDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("Database connected successfully");
  } catch (error) {
    console.log(`Database connection fail: ${error}`);
  }
};
