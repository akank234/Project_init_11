export const sendResetLinkMailBody = (linkUrl: URL) => {
  return `
  <p>Click below to reset your password:</p>
  <a href="${linkUrl.toString()}">Reset Password</a>
  <p>This link will expire in 15 minutes.</p>
`;
};
export const registerUserEmailBody =
  "<b>You have registered successfully. Login to use the services of the application.</b>";

export const sendEmailVerificationMailBody = (linkUrl: URL) => {
  return `
  <p>Click below to verify your email:</p>
  <a href="${linkUrl.toString()}">Verify Email</a>
`;
};

export const reminderEmailBody = (
  reminderTitle: string,
  reminderTime: Date,
) => {
  return `
  <p>This is a reminder for your task: <strong>${reminderTitle}</strong> scheduled at <strong>${reminderTime}</strong></p>
`;
};
export const todoSummaryEmailBody = (todoSummary: any) => {
  return `
  <h2>Your Weekly TODO Summary</h2>
  <p>Total TODOs: ${todoSummary.totalTodos}</p>
  <p>Completed TODOs: ${todoSummary.completedTodos}</p>
  <p>Pending TODOs: ${todoSummary.pendingTodos}</p>
  <p>Overdue TODOs: ${todoSummary.overdueTodos}</p>
`;
};
