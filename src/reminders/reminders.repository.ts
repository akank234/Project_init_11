import { ReminderModel } from "./reminders.model.ts";
import type { IReminders } from "./reminders.types.ts";

const findAll = async (condition: any) => {
  try {
    return await ReminderModel.findAll(condition);
  } catch (error) {
    throw error;
  }
};

const create = async (reminder: IReminders, userId: string) => {
  try {
    return await ReminderModel.create({
      ...reminder,
      createdBy: userId,
      userId,
    });
  } catch (error) {
    throw error;
  }
};
const findOne = async (condition: any) => {
  try {
    return await ReminderModel.findOne(condition);
  } catch (error) {
    throw error;
  }
};
const deleteReminder = async (condition: any) => {
  try {
    return await ReminderModel.update(
      { deletedAt: new Date() },
      { where: condition },
    );
  } catch (error) {
    throw error;
  }
};
const update = async (reminder: any, condition: any) => {
  try {
    return await ReminderModel.update(reminder, condition);
  } catch (error) {
    throw error;
  }
};
export default { create, findOne, deleteReminder, update, findAll };
