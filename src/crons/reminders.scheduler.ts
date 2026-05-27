import cron from "node-cron";
import { logger } from "../app.ts";
import { ReminderModel } from "../reminders/reminders.model.ts";
export const startReminderCron = () => {
  cron.schedule("* * * * *", async () => {
    const now = new Date();

    const reminders = await ReminderModel.findAll();

    for (const reminder of reminders) {
      if (reminder.reminderType === "fixed") {
        logger.info(`inside fixed reminder type`);
        logger.info(
          `DIFF(ms) --- ${now.getTime() - new Date(reminder.time!).getTime()}`,
        );
        if (reminder.time && reminder.time <= now && !reminder.lastExecutedAt) {
          logger.info(`Running fixed reminder:${reminder.title}`);

          await reminder.update({
            lastExecutedAt: now,
          });
        }
      }

      if (reminder.reminderType === "interval") {
        if (!reminder.interval) continue;

        const lastRun = reminder.lastExecutedAt ?? reminder.createdAt;

        const diff = (now.getTime() - new Date(lastRun).getTime()) / 1000;

        if (diff >= reminder.interval) {
          console.log("Running interval reminder:", reminder.title);

          await reminder.update({
            lastExecutedAt: now,
          });
        }
      }
    }
  });
};
