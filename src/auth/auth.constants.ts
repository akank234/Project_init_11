export const AUTH_RESPONSES = {
  CONFLICT: "An account with this email already exists.",
  USER_NOT_FOUND: "No account found with the provided email.",
  INVALID_PASSWORD: "Incorrect password.",
  SIGNED_UP_SUCCESS: "Account created successfully.",
  SIGNIN_SUCCESS: "Signed in successfully.",
  PASSWORD_CHANGED_SUCCESS: "Password updated successfully.",

  NAME_IS_REQUIRED: "Name is required.",
  EMAIL_IS_REQUIRED: "Email is required.",
  PASSWORD_IS_REQUIRED: "Password is required.",
  ROLE_IS_REQUIRED: "Role is required.",

  INVALID_CREDENTIALS: "Invalid Credentials",
  INVALID_EMAIL_FORMAT: "Please enter a valid email address.",
  NAME_MIN_LENGTH: "Name must be at least 3 characters long.",
  EMAIL_IS_ALREADY_REGISTERED: "This email is already registered.",

  PASSWORD_MIN_LENGTH: "Password must be at least 6 characters long.",
  BOTH_CURRENT_AND_NEW_PASSWORD_REQUIRED:
    "Both current and new passwords are required.",
  BOTH_NEW_PASSWORD_AND_CONFIRM_PASSWORD_REQUIRED:
    "Both new password and confirm passwords are required.",
  PASSWORD_REUSE_NOT_ALLOWED:
    "New password should not be same as current password.",
  PASSWORD_AND_CONFIRM_PASSWORD_NOT_SAME:
    "Password and confirm password are not same.",
  IF_MAIL_REGISTERED_EMAIL_IS_SENT:
    "If email is registered, email will be sent.",
  REGISTERED_USING_GOOGLE:
    "This account is registered using Google. Please sign in with Google.",
  REFRESH_TOKEN_IS_REQUIRED:
    "Refresh token is required. Please send refresh token in query.",
  REFRESH_TOKEN_SHOULD_NOT_BE_EMPTY: "Refresh token should not be empty.",
  INVALID_TOKEN: "Invalid or expired token.",
  EMAIL_VERIFICATION_SUCCESS: "Email verified successfully.",
};
