export interface IReminders {
  id?: string;
  reminderType: ReminderTypes;
  title: string;
  subTitle?: string;
  time?: Date;
  interval?: number;
  lastExecutedAt?: Date | null;
}

export const ReminderTypes = {
  fixed: "fixed",
  interval: "interval",
} as const;

export type ReminderTypes = (typeof ReminderTypes)[keyof typeof ReminderTypes];
