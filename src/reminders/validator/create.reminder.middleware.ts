import type { NextFunction, Request, Response } from "express";
import z from "zod";
import { addReminderSchema } from "./create.reminder.schema.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../../common/error-handler/error-constants.ts";
import { AppError } from "../../common/error-handler/app-error.ts";
import { logger } from "../../app.ts";

export const validateAddReminder = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      logger.warn(`inside validate add reminder ${!req.body}`);
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        appErrorList[ERROR_CODES.BAD_REQUEST],
      );
    }

    const result = addReminderSchema.safeParse(req.body);
    if (!result.success) {
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        result.error.issues.map((err) => err.message),
      );
    }
    next();
  } catch (error) {
    next(error);
  }
};
