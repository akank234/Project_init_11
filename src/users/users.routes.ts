import {
  Router,
  type Response,
  type Request,
  type NextFunction,
} from "express";
import {
  validateChangePassword,
  validateResetPassword,
} from "./users.validator.ts";
import { StatusCodes } from "../common/constants/status.codes.ts";
import { ResponseWrapper } from "../common/response-interceptor/response-wrapper.ts";
import usersService from "./users.service.ts";
import type { IChangePassword } from "./users.types.ts";
import { authorizeResetPassword } from "../utitlity/authorization.ts";
import { logger } from "../app.ts";
import { RouteConstants } from "../common/constants/route.constants.ts";

export const userRouter = Router();

userRouter.post(
  RouteConstants.USER.CHANGE_PASSWORD,
  validateChangePassword,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const { userId } = (req as any).user;
      const successMessage = await usersService.changePassword({
        currentPassword: currentPassword,
        newPassword: newPassword,
        id: userId,
      } as IChangePassword);
      return res
        .status(StatusCodes.UPDATE)
        .send(
          new ResponseWrapper(
            {},
            StatusCodes.UPDATE.toString(),
            successMessage,
          ),
        );
    } catch (error) {
      next(error);
    }
  },
);

userRouter.post(
  RouteConstants.USER.RESET_PASSWORD,
  authorizeResetPassword,
  validateResetPassword,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { newPassword, confirmPassword } = req.body;
      const { userId } = (req as any).user;
      const successMessage = await usersService.resetPassword({
        id: userId,
        confirmPassword: confirmPassword,
        newPassword: newPassword,
      });
      return res
        .status(StatusCodes.UPDATE)
        .send(
          new ResponseWrapper(
            {},
            StatusCodes.UPDATE.toString(),
            successMessage,
          ),
        );
    } catch (error) {
      next(error);
    }
  },
);
