import { config } from "dotenv";
import { email } from "zod";

config();
export const DOT_ENV = {
  dbUserName: process.env.DB_USERNAME || "postgres",
  dbPassword: process.env.DB_PASSWORD || "admin",
  dbName: process.env.DB_NAME || "project_init_11",
  dbPort: Number(process.env.DB_PORT) || 5432,
  dbHost: process.env.DB_HOST || "127.0.0.1",
  systemEmail: process.env.SYSTEM_MAIL as string,
  secretKey: process.env.SECRET_KEY as string,
  appPassword: process.env.APP_PASSWORD as string,
  saltRounds: process.env.SALT_ROUNDS as string,
  reesetPasswordKey: process.env.RESET_PASSWORD_KEY as string,
  refreshTokenKey: process.env.REFRESH_TOKEN_KEY as string,
  accessTokenExpiryTime: process.env.ACCESS_TOKEN_EXPIRY_TIME as string,
  refreshTokenExpiryTime: process.env.REFRESH_TOKEN_EXPIRY_TIME as string,
  resetPasswordExpiryTime: process.env
    .RESET_PASSWORD_TOKEN_EXPIRY_TIME as string,
  clientId: process.env.CLIENT_ID as string,
  clientSecret: process.env.CLIENT_SECRET as string,
  redirectUri: process.env.REDIRECT_URI as string,
  forgotPasswordRedirectURL: process.env.FORGOT_PASSWORD_REDIRECT_URL as string,
  emailVerificationKey: process.env.EMAIL_VERIFICATION_KEY as string,
  emailVerificationRedirectURL: process.env
    .EMAIL_VERIFICATION_REDIRECT_URL as string,
};
