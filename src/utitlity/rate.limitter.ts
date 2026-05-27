import type { Request, Response, NextFunction } from "express";
import { redisClient } from "../config/redis-client.ts";
import { AppError } from "../common/error-handler/app-error.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../common/error-handler/error-constants.ts";
import { logger } from "../app.ts";
import type { IExcludedPaths } from "./authorization.ts";
import { RouteConstants } from "../common/constants/route.constants.ts";

export interface IRateLimitConfig {
  windowMs: number;
  max: number;
}

export const addTodoRateLimiterConfig: IRateLimitConfig = {
  windowMs: 15 * 60 * 1000,
  max: 50,
};

export const authRateLimiterConfig: IRateLimitConfig = {
  windowMs: 15 * 60 * 1000,
  max: 10,
};

export const emailVerificationRateLimiterConfig: IRateLimitConfig = {
  windowMs: 60 * 60 * 1000,
  max: 5,
};

export const forgotPasswordRateLimiterConfig: IRateLimitConfig = {
  windowMs: 60 * 60 * 1000,
  max: 5,
};

export const emailReminderRateLimiterConfig: IRateLimitConfig = {
  windowMs: 60 * 60 * 1000,
  max: 5,
};

const RATE_LIMIT_CONFIG_MAP: Record<string, IRateLimitConfig> = {
  [`POST:${RouteConstants.AUTH.LOGIN}`]: authRateLimiterConfig,

  [`POST:${RouteConstants.AUTH.FORGOT_PASSWORD}`]:
    forgotPasswordRateLimiterConfig,

  [`POST:${RouteConstants.USER.RESET_PASSWORD}`]:
    forgotPasswordRateLimiterConfig,

  [`GET:${RouteConstants.AUTH.VERIFY_EMAIL}`]:
    emailVerificationRateLimiterConfig,

  [`POST:${RouteConstants.TODO.CREATE}`]: addTodoRateLimiterConfig,
};

export const rateLimiterMiddleware = (includedRoutes: IExcludedPaths[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const routeKey = `${req.method}:${req.path}`;

      logger.info(
        `Processing request for ${routeKey} ${JSON.stringify(redisClient)}`,
      );
      const config = RATE_LIMIT_CONFIG_MAP[routeKey];

      if (!config) {
        return next();
      }

      const user = (req as any).user;
      let identifier: string | undefined;
      if (routeKey === `POST:${RouteConstants.AUTH.LOGIN}`) {
        identifier = req.body.email || req.ip!;
      } else {
        identifier = user?.userId || req.ip || req.headers["x-forwarded-for"];
      }
      if (!identifier) {
        return next();
      }

      const redisKey = `rate-limit:${routeKey}:${identifier}`;

      const currentRequestCount = await redisClient.incr(redisKey);
      if (currentRequestCount === 1) {
        await redisClient.expire(redisKey, Math.ceil(config.windowMs / 1000));
      }

      if (currentRequestCount > config.max) {
        throw new AppError(
          ERROR_CODES.TOO_MANY_REQUESTS,
          appErrorList[ERROR_CODES.TOO_MANY_REQUESTS],
        );
      }

      return next();
    } catch (error) {
      next(error);
    }
  };
};
