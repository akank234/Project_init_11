export const EMAIL_TEXT_CONSTANTS = {
  WELCOME: "Welcome",
  TAP_ON_BELOW_LINK: "Tap on the below link to reset password.",
  REMINDER_FOR_TASK: (reminderTitle: string, reminderTime: Date) =>
    `This is a reminder for your task: ${reminderTitle} scheduled at ${reminderTime}`,
};
