import { DOT_ENV } from "../../config.env.ts";
import { logger } from "../app.ts";
import { QUEUE_CONSTANTS } from "../common/bullmq-queue/queue.contants.ts";
import { sendMail } from "../common/email-service/email-service.ts";
import { Worker } from "bullmq";
import type { IEmailData } from "../common/email-service/email-types.ts";
import { redisConnection } from "../config/redis-connection.ts";
import { todoSummaryEmailBody } from "../common/email-service/email-body.ts";
import { EMAIL_SUBJECTS } from "../common/email-service/email-subject-constants.ts";

export const todoSummaryWorker = () => {
  logger.info("🚀 TODO SUMMARY WORKER STARTED");
  try {
    const worker = new Worker(
      QUEUE_CONSTANTS.TODO_SUMMARY_QUEUE,
      async (job: {
        name: string;
        data: { email: string; todoSummary: any };
      }) => {
        const { email, todoSummary } = job.data;
        if (email) {
          sendMail(<IEmailData>{
            from: DOT_ENV.systemEmail,
            to: email,
            subject: EMAIL_SUBJECTS.TODO_SUMMARY,
            html: todoSummaryEmailBody(todoSummary),
          });
        }
      },
      {
        connection: redisConnection,
      },
    );
    return worker;
  } catch (error) {
    logger.error(`Error in TODO SUMMARY WORKER: ${error}`);
  }
};
