import type { Request, Response, NextFunction } from "express";
import z from "zod";
import { AUTH_RESPONSES } from "../auth/auth.constants.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../common/error-handler/error-constants.ts";
import { AppError } from "../common/error-handler/app-error.ts";

const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .nonempty(AUTH_RESPONSES.BOTH_CURRENT_AND_NEW_PASSWORD_REQUIRED)
    .min(6, AUTH_RESPONSES.PASSWORD_MIN_LENGTH),
  newPassword: z
    .string()
    .nonempty(AUTH_RESPONSES.BOTH_CURRENT_AND_NEW_PASSWORD_REQUIRED)
    .min(6, AUTH_RESPONSES.PASSWORD_MIN_LENGTH),
  confirmPassword: z
    .string()
    .nonempty(AUTH_RESPONSES.BOTH_NEW_PASSWORD_AND_CONFIRM_PASSWORD_REQUIRED)
    .min(6, AUTH_RESPONSES.PASSWORD_MIN_LENGTH),
});

export const validateChangePassword = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return next(
        new AppError(
          ERROR_CODES.BAD_REQUEST,
          appErrorList[ERROR_CODES.BAD_REQUEST],
        ),
      );
    } else {
      const result = changePasswordSchema.safeParse(req.body);
      if (!result.success) {
        const errorList = result.error._zod.def.map((err) => err.message)[0];

        return next(new AppError(ERROR_CODES.BAD_REQUEST, errorList));
      }
      next();
    }
  } catch (error) {
    next(error);
  }
};

const resetPasswordSchema = z.object({
  newPassword: z
    .string()
    .nonempty(AUTH_RESPONSES.PASSWORD_IS_REQUIRED)
    .min(6, AUTH_RESPONSES.PASSWORD_MIN_LENGTH),
  confirmPassword: z
    .string()
    .nonempty(AUTH_RESPONSES.BOTH_NEW_PASSWORD_AND_CONFIRM_PASSWORD_REQUIRED)
    .min(6, AUTH_RESPONSES.PASSWORD_MIN_LENGTH),
});

export const validateResetPassword = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return next(
        new AppError(
          ERROR_CODES.BAD_REQUEST,
          appErrorList[ERROR_CODES.BAD_REQUEST],
        ),
      );
    } else {
      const result = resetPasswordSchema.safeParse(req.body);
      if (!result.success) {
        const errorList = result.error._zod.def.map((err) => err.message)[0];
        return next(new AppError(ERROR_CODES.BAD_REQUEST, errorList));
      } else {
        next();
      }
    }
  } catch (error) {}
};
