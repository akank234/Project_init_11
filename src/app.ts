import express from "express";
import { connectToDB } from "./config/db-connection.ts";
import { resInterceptor } from "./common/response-interceptor/response-interceptor.ts";
import { registerRoutes } from "./routes/routes.register.ts";
import { authorize } from "./utitlity/authorization.ts";
import {
  excludedRoutes,
  rateLimitIncludedRoutes,
} from "./routes/routes.data.ts";
import pino from "pino";
import { reminderQueue } from "./common/bullmq-queue/queues.ts";
import { reminderWorker } from "./reminders/reminders.worker.ts";
import { todoSummaryCron } from "./crons/todo.summary.schuler.ts";
import { rateLimiterMiddleware } from "./utitlity/rate.limitter.ts";
import cors from "cors";

export const logger = pino();
export const startServer = async () => {
  const PORT = process.env.PORT;
  const app = express();
  app.use(resInterceptor);
  app.use(express.json());
  app.use(
    cors({
      origin: "http://localhost:3000",
    }),
  );
  app.use(authorize(excludedRoutes));
  // app.use(rateLimiterMiddleware(rateLimitIncludedRoutes));
  registerRoutes(app);

  try {
    await connectToDB();
    logger.info(`PORT: ${PORT}`);
    app.listen(PORT, () => {
      logger.info(`Application started listening on PORT: ${PORT}`);
    });
    todoSummaryCron();
    //  startReminderCron();
  } catch (error) {
    logger.error(`error in starting server : ${error}`);
  }
};
