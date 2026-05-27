import { logger } from "../app.ts";
import { REMINDER_RESPONSES } from "./reminders.constants.ts";
import { addReminderToQueue } from "./reminders.queue.ts";
import reminderRepo from "./reminders.repository.ts";
import type { IReminders } from "./reminders.types.ts";

const getReminders = async (userId: string) => {
  try {
    const reminders = await reminderRepo.findAll({
      where: { userId, deletedAt: null },
    });
    return reminders;
  } catch (error) {
    throw error;
  }
};
const addReminder = async (reminder: IReminders, userId: string) => {
  try {
    const createdReminder = await reminderRepo.create(reminder, userId);
    await addReminderToQueue(
      {
        ...reminder,
        id: createdReminder.id,
        lastExecutedAt: null,
      },
      userId,
    );
    logger.info(`Reminder added to queue: ${JSON.stringify(reminder)}`);

    return REMINDER_RESPONSES.REMINDER_ADDED_SUCCESSFULLY;
  } catch (error) {
    throw error;
  }
};

const deleteReminder = async (reminderId: string, userId: string) => {
  try {
    const doesReminderExist = await reminderRepo.findOne({
      where: { id: reminderId, createdBy: userId },
    });
    if (!doesReminderExist) {
      return REMINDER_RESPONSES.REMINDER_NOT_FOUND;
    }
    await reminderRepo.deleteReminder({ where: { id: reminderId } });
    return REMINDER_RESPONSES.REMINDER_DELETED_SUCCESSFULLY;
  } catch (error) {
    throw error;
  }
};
const updateReminder = async (
  reminder: IReminders,
  reminderId: string,
  userId: string,
) => {
  try {
    const doesReminderExist = await reminderRepo.findOne({
      where: { id: reminderId, createdBy: userId },
    });
    logger.info(`does reminder exist -- ${doesReminderExist}`);
    if (!doesReminderExist) {
      return REMINDER_RESPONSES.REMINDER_NOT_FOUND;
    }
    await reminderRepo.update(
      {
        ...reminder,
      },
      { where: { id: reminderId } },
    );
    const updatedReminder = await reminderRepo.findOne({
      where: { id: reminderId },
    });
    await addReminderToQueue(
      {
        ...updatedReminder?.get(),
        lastExecutedAt: null,
      } as IReminders,
      userId,
    );
    return REMINDER_RESPONSES.REMINDER_ADDED_SUCCESSFULLY;
  } catch (error) {
    throw error;
  }
};

export default { addReminder, deleteReminder, updateReminder, getReminders };
