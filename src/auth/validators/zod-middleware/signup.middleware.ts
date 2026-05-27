import z from "zod";
import { AUTH_RESPONSES } from "../../auth.constants.ts";
import { Roles } from "../../../roles/roles.types.ts";
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../../../common/error-handler/app-error.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../../../common/error-handler/error-constants.ts";
import { signUpSchema } from "../zod-schema/signup.schema.ts";

export const validateSignUpData = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        appErrorList[ERROR_CODES.BAD_REQUEST],
      );
    }
    const result = signUpSchema.safeParse(req.body);

    if (!result.success) {
      const errorMessages = result.error;
      const errorList = errorMessages._zod.def.map((err) => err.message);
      throw new AppError(ERROR_CODES.BAD_REQUEST, errorList);
    }
    next();
  } catch (error) {
    next(error);
  }
};
