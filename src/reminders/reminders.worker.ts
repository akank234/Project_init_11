import { Worker } from "bullmq";
import { redisConnection } from "../config/redis-connection.ts";
import { ReminderModel } from "./reminders.model.ts";
import { QUEUE_CONSTANTS } from "../common/bullmq-queue/queue.contants.ts";
import { logger } from "../app.ts";
import { reminderQueue } from "../common/bullmq-queue/queues.ts";
import { sendMail } from "../common/email-service/email-service.ts";
import { DOT_ENV } from "../../config.env.ts";
import { UserModel } from "../users/user.model.ts";
import { reminderEmailBody } from "../common/email-service/email-body.ts";
import { EMAIL_SUBJECTS } from "../common/email-service/email-subject-constants.ts";
import { EMAIL_TEXT_CONSTANTS } from "../common/email-service/email-text_constants.ts";

export const reminderWorker = () => {
  try {
    const worker = new Worker(
      QUEUE_CONSTANTS.REMINDER_QUEUE,
      async (job) => {
        logger.info(`Processing job: ${job.name}`);

        const { reminderId } = job.data;

        const reminder = await ReminderModel.findByPk(reminderId);

        if (!reminder) return;

        logger.info(`Executing reminder: ${reminder.title}`);
        logger.info(`job contains -- ${JSON.stringify(job)}`);
        if (reminder.reminderType == "fixed") {
          logger.info(`inside delete block`);
          logger.info(`job to delete is : ${job.id}`);
          reminderQueue.remove(job.id!);
        }

        const user: UserModel | null = await UserModel.findByPk(
          reminder.userId,
        );
        if (user) {
          if (user.email) {
            sendMail({
              from: DOT_ENV.systemEmail,
              to: user.email,
              subject: EMAIL_SUBJECTS.REMINDER(reminder.title),
              text: EMAIL_TEXT_CONSTANTS.REMINDER_FOR_TASK(
                reminder.title,
                reminder.time!,
              ),
              html: reminderEmailBody(reminder.title, reminder.time!),
            });
          }
        }

        await reminder.update({
          lastExecutedAt: new Date(),
        });
      },
      {
        connection: redisConnection,
      },
    );
    return worker;
  } catch (error) {
    logger.error(`Error in reminder worker: ${error}`);
  }
};
