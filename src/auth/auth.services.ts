import { AppError } from "../common/error-handler/app-error.ts";
import usersService from "../users/users.service.ts";
import type { IUser } from "../users/users.types.ts";
import { comparePassword } from "../utitlity/utitlity.service.ts";
import { AUTH_RESPONSES } from "./auth.constants.ts";
import { generateJwt, verifyEmailToken } from "../utitlity/authorization.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../common/error-handler/error-constants.ts";
import { DOT_ENV } from "../../config.env.ts";
import { EMAIL_SUBJECTS } from "../common/email-service/email-subject-constants.ts";
import { EMAIL_TEXT_CONSTANTS } from "../common/email-service/email-text_constants.ts";
import { sendResetLinkMailBody } from "../common/email-service/email-body.ts";
import { sendMail } from "../common/email-service/email-service.ts";
import { logger } from "../app.ts";
import {
  AuthProvider,
  type IAccessTokenPayload,
  type IRefreshTokenPayload,
} from "./auth.types.ts";
import type { StringValue } from "ms";
import { OAuth2Client } from "google-auth-library";
import type { GetTokenResponse } from "google-auth-library/build/src/auth/oauth2client.js";
import { Roles } from "../roles/roles.types.ts";
import { forgotPasswordRedirectURL } from "../common/constants/app.constants.ts";

const registerUser = async (user: IUser): Promise<string> => {
  try {
    await usersService.createUser(user);
    return AUTH_RESPONSES.SIGNED_UP_SUCCESS;
  } catch (error) {
    throw error;
  }
};
const login = async (enteredEmail: string, enteredPassword: string) => {
  try {
    const user = await usersService.findUser({
      where: { email: enteredEmail },
    });
    logger.info(`user found for login ${JSON.stringify(user)}`);
    if (!user)
      throw new AppError(ERROR_CODES.NOT_FOUND, AUTH_RESPONSES.USER_NOT_FOUND);
    const { password, email, role, id } = user.get();
    const isCredentialValid = comparePassword(
      enteredPassword,
      password as string,
    );
    logger.info(`credential valid: ${isCredentialValid}`);
    if (!isCredentialValid) {
      throw new AppError(
        ERROR_CODES.INVALID_CREDENTIALS,
        AUTH_RESPONSES.INVALID_CREDENTIALS,
      );
    }
    return {
      accessToken: _generateAccessToken({
        email: email,
        role: role,
        userId: id as string,
      }),
      refreshToken: _generateRefreshToken({ userId: id as string }),
    };
  } catch (error) {
    throw error;
  }
};

const forgotPassword = async (email: string) => {
  try {
    const user = await usersService.findUser({ where: { email } });
    if (!user) return AUTH_RESPONSES.IF_MAIL_REGISTERED_EMAIL_IS_SENT;

    const { provider, id } = user.get();
    if (provider === AuthProvider.google) {
      throw new AppError(
        ERROR_CODES.FORBIDDEN,
        AUTH_RESPONSES.REGISTERED_USING_GOOGLE,
      );
    }

    const token = generateJwt({ userId: id }, DOT_ENV.reesetPasswordKey, {
      expiresIn: DOT_ENV.resetPasswordExpiryTime as StringValue,
    });
    logger.info(`reset password token -- ${token}`);
    sendMail({
      from: DOT_ENV.systemEmail,
      to: email,
      subject: EMAIL_SUBJECTS.RESET_PASSWORD,
      text: EMAIL_TEXT_CONSTANTS.TAP_ON_BELOW_LINK,
      html: sendResetLinkMailBody(forgotPasswordRedirectURL(token)),
    });
    return AUTH_RESPONSES.IF_MAIL_REGISTERED_EMAIL_IS_SENT;
  } catch (error) {
    throw error;
  }
};
export const refreshToken = async (userId: string) => {
  try {
    const user = await usersService.findUser({ where: { id: userId } });
    if (!user) {
      throw new AppError(
        ERROR_CODES.UNAUTHORIZED,
        appErrorList[ERROR_CODES.UNAUTHORIZED],
      );
    }
    return {
      accessToken: _generateAccessToken({
        email: user.email,
        role: user.role,
        userId: user.id,
      }),
      refreshToken: _generateRefreshToken({ userId: userId }),
    };
  } catch (error) {
    throw error;
  }
};

const _generateAccessToken = (payload: IAccessTokenPayload) => {
  try {
    return generateJwt(payload, DOT_ENV.secretKey, {
      expiresIn: DOT_ENV.accessTokenExpiryTime as StringValue,
    });
  } catch (error) {
    throw error;
  }
};
const _generateRefreshToken = (payload: IRefreshTokenPayload) => {
  try {
    return generateJwt(payload, DOT_ENV.refreshTokenKey, {
      expiresIn: DOT_ENV.refreshTokenExpiryTime as StringValue,
    });
  } catch (error) {
    throw error;
  }
};

const verfiyGoogleAuth = async (code: string) => {
  try {
    const client = new OAuth2Client(
      DOT_ENV.clientId,
      DOT_ENV.clientSecret,
      DOT_ENV.redirectUri,
    );
    const { tokens } = (await client.getToken(
      code as string,
    )) as GetTokenResponse;

    const ticket = await client.verifyIdToken({
      idToken: tokens.id_token!,
      audience: client._clientId as string,
    });

    const payload = ticket.getPayload();
    if (!payload)
      throw new AppError(
        ERROR_CODES.SOMETHING_WENT_WRONG,
        appErrorList[ERROR_CODES.SOMETHING_WENT_WRONG],
      );

    let user = await usersService.findUser({
      where: { email: payload.email as string },
    });

    if (!user) {
      user = await usersService.createUser({
        email: payload.email as string,
        name: payload.name as string,
        role: Roles.user,
        provider: AuthProvider.google,
      });
    }
    return {
      accessToken: _generateAccessToken({
        email: payload.email as string,
        role: user.role,
        userId: user.id,
      }),
      refreshToken: _generateRefreshToken({ userId: user.id }),
    };
  } catch (error) {
    throw error;
  }
};
const verifyUserEmail = async (token: string) => {
  try {
    logger.info(`verifying email with token : ${token}`);
    const payload = verifyEmailToken(token);
    if (!payload) {
      throw new AppError(
        AUTH_RESPONSES.INVALID_TOKEN,
        appErrorList[ERROR_CODES.UNAUTHORIZED],
      );
    }
    const { email } = payload as any;

    logger.info(
      `email verification payload -- ${JSON.stringify(payload)} ${email}`,
    );
    const user = await usersService.findUser({
      where: { email: email },
    });
    if (!user) {
      throw new AppError(ERROR_CODES.NOT_FOUND, AUTH_RESPONSES.USER_NOT_FOUND);
    }
    if (!user.isVerified) {
      await usersService.markUserAsVerified(user);
    }
    return AUTH_RESPONSES.EMAIL_VERIFICATION_SUCCESS;
  } catch (error) {
    throw error;
  }
};

export default {
  registerUser,
  login,
  forgotPassword,
  refreshToken,
  getGoogleTokens: verfiyGoogleAuth,
  verifyUserEmail,
};
