import { DOT_ENV } from "../../../config.env.ts";

export const APP_CONSTANTS = {
  PAGE_SIZE: 10,
  DEFAULT_SORTING_ORDER: "ASC",
  ASC_SORTING_ORDER: "ASC",
  DESC_SORTING_ORDER: "DESC",
  REMINDER_LEAD_TIME_IN_MS: 2 * 60 * 60 * 1000, // 2 hour
  TODO_LIST_CACHE_EXPIRATION_TIME_IN_SECONDS: 60 * 60, // 1 hour
  RETRY_DELAY_IN_MS: 5000, // 5 seconds
  RETRY_ATTEMPTS: 3,
};

export const forgotPasswordRedirectURL = (token: string): URL =>
  new URL(`${DOT_ENV.forgotPasswordRedirectURL}${token}`);

export const emailVerificationRedirectURL = (token: string): URL =>
  new URL(`${DOT_ENV.emailVerificationRedirectURL}?token=${token}`);
