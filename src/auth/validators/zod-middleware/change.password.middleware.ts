import type { Request, Response, NextFunction } from "express";
import { AppError } from "../../../common/error-handler/app-error.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../../../common/error-handler/error-constants.ts";
import { changePasswordSchema } from "../zod-schema/change.password.schema.ts";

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
