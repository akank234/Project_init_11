import type { Request, Response, NextFunction } from "express";
import { AppError } from "../../../common/error-handler/app-error.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../../../common/error-handler/error-constants.ts";
import { refreshTokenSchema } from "../zod-schema/refresh.token.schema.ts";

export const validateRefreshToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.query || Object.keys(req.query).length === 0) {
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        appErrorList[ERROR_CODES.BAD_REQUEST],
      );
    } else {
      const result = refreshTokenSchema.safeParse(req.query);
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
