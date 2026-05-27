import z from "zod";
import { REMINDER_RESPONSES } from "../reminders.constants.ts";
import { ReminderTypes } from "../reminders.types.ts";

export const addReminderSchema = z
  .object({
    reminderType: z.enum(
      ReminderTypes,
      REMINDER_RESPONSES.REMINDER_TYPE_SUPPORTED_VALUES,
    ),
    title: z
      .string()
      .nonempty(REMINDER_RESPONSES.REMINDER_TITLE_ISREQUIRED)
      .min(3, REMINDER_RESPONSES.REMINDER_TITLE_LENGTH),
    subTitle: z.string().optional(),
    time: z.coerce.date().optional(),
    interval: z.number().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.reminderType === "fixed" && !data.time) {
      ctx.addIssue({
        path: ["time"],
        code: "custom",
        message: REMINDER_RESPONSES.REMINDER_DATE_AND_TIME_IS_REQUIRED,
      });
    }

    if (data.reminderType === "interval" && data.interval == null) {
      ctx.addIssue({
        path: ["interval"],
        code: "custom",
        message: REMINDER_RESPONSES.REMINDER_TIME_INTERVAL_IS_REQUIRED,
      });
    }
  });
