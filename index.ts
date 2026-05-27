import { config } from "dotenv";
import { startServer } from "./src/app.ts";
import { validateEnv } from "./src/utitlity/utitlity.service.ts";
import { DOT_ENV } from "./config.env.ts";

config();
validateEnv(DOT_ENV);
startServer();
