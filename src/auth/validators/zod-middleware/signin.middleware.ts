import z from "zod";
import { AUTH_RESPONSES } from "../../auth.constants.ts";
import type { Request, Response, NextFunction } from "express";
import {
  appErrorList,
  ERROR_CODES,
} from "../../../common/error-handler/error-constants.ts";
import { AppError } from "../../../common/error-handler/app-error.ts";
import { signInSchema } from "../zod-schema/signin.schema.ts";
import { logger } from "../../../app.ts";

export const validateSignInData = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      logger.info(`request body is empty`);
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        appErrorList[ERROR_CODES.BAD_REQUEST],
      );
    } else {
      const result = signInSchema.safeParse(req.body);
      logger.info(`parsed sign-in data: ${JSON.stringify(result)}`);
      if (!result.success) {
        const errorMessages = result.error;
        const errorList = errorMessages._zod.def.map((err) => err.message);

        return next(new AppError(ERROR_CODES.BAD_REQUEST, errorList));
      }
      next();
    }
  } catch (error) {
    next(error);
  }
};
