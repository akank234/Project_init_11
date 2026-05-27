import type { Request, NextFunction, Response } from "express";
import { AppError } from "../common/error-handler/app-error.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../common/error-handler/error-constants.ts";
import jwt from "jsonwebtoken";
import { DOT_ENV } from "../../config.env.ts";
import { logger } from "../app.ts";
import type { StringValue } from "ms";
import { AUTH_RESPONSES } from "../auth/auth.constants.ts";

export const Methods = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  PATCH: "PATCH",
  DELETE: "DELETE",
} as const;
type Method = keyof typeof Methods;

export interface IExcludedPaths {
  path: string;
  method: Method;
}

export const generateJwt = (
  payload: any,
  secretKey: string,
  options: jwt.SignOptions,
): string => {
  try {
    const token = jwt.sign(payload, secretKey, options);
    return token;
  } catch (error) {
    throw new AppError(ERROR_CODES.SOMETHING_WENT_WRONG, error);
  }
};

export const authorize = (excludedPaths: IExcludedPaths[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (
        excludedPaths.find(
          (route) => route.path === req.path && route.method === req.method,
        ) ||
        (req.path === "/auth/refresh-token" && req.method === Methods.GET)
      ) {
        next();
      } else {
        const token = req.headers.authorization
          ?.split("Bearer")[1]
          ?.trimStart();
        logger.info(`token - ${token}`);
        if (!token) {
          throw new AppError(
            ERROR_CODES.UNAUTHORIZED,
            appErrorList[ERROR_CODES.UNAUTHORIZED],
          );
        } else {
          const payload = jwt.verify(token, DOT_ENV.secretKey);
          (req as any).user = payload;
          next();
        }
      }
    } catch (error) {
      logger.error(
        `Authorization error: ${error instanceof Error ? error.message : error}`,
      );
      next(error);
    }
  };
};

export const authorizeResetPassword = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.headers.authorization?.split("Bearer ")[1];
    if (!token) {
      throw new AppError(
        ERROR_CODES.UNAUTHORIZED,
        appErrorList[ERROR_CODES.UNAUTHORIZED],
      );
    } else {
      const payload = jwt.verify(token, DOT_ENV.reesetPasswordKey);
      (req as any).user = payload;
      next();
    }
  } catch (error) {
    next(error);
  }
};

export const authorizeRefreshToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { refreshToken } = req.query;
    if (!refreshToken) {
      throw new AppError(
        ERROR_CODES.UNAUTHORIZED,
        appErrorList[ERROR_CODES.UNAUTHORIZED],
      );
    }

    const payload = jwt.verify(refreshToken as string, DOT_ENV.refreshTokenKey);
    (req as any).user = payload;
    next();
  } catch (error) {
    next(error);
  }
};

export const verifyEmailToken = (token: string) => {
  try {
    const payload = jwt.verify(token, DOT_ENV.emailVerificationKey);
    return payload;
  } catch (error) {
    throw new AppError(
      AUTH_RESPONSES.INVALID_TOKEN,
      appErrorList[ERROR_CODES.UNAUTHORIZED],
    );
  }
};

export const generateJwtForEmailVerification = (payload: any) => {
  try {
    const token = jwt.sign(payload, DOT_ENV.emailVerificationKey, {});
    return token;
  } catch (error) {
    throw new AppError(ERROR_CODES.SOMETHING_WENT_WRONG, error);
  }
};
