import {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import type { IUser } from "../users/users.types.ts";
import authServices from "./auth.services.ts";
import { StatusCodes } from "../common/constants/status.codes.ts";
import { ResponseWrapper } from "../common/response-interceptor/response-wrapper.ts";
import { AUTH_RESPONSES } from "./auth.constants.ts";
import { validateSignUpData } from "./validators/zod-middleware/signup.middleware.ts";
import { validateSignInData } from "./validators/zod-middleware/signin.middleware.ts";
import { validateForgotPassword } from "./validators/zod-middleware/forgot.password.middleware.ts";
import { authorizeRefreshToken } from "../utitlity/authorization.ts";
import { logger } from "../app.ts";
import { validateRefreshToken } from "./validators/zod-middleware/refresh.token.middleware.ts";

export const authRouter = Router();

authRouter.post(
  "/sign-up",
  validateSignUpData,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password, name, role } = req.body;
      const user: IUser = {
        email: email,
        name: name,
        role: role,
        password: password,
      };
      const successMessage = (await authServices.registerUser(user)) as string;
      return res
        .status(StatusCodes.OK)
        .send(
          new ResponseWrapper({}, StatusCodes.OK.toString(), successMessage),
        );
    } catch (error) {
      next(error);
    }
  },
);

authRouter.post(
  "/login",
  validateSignInData,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      logger.info(`reached routes`);
      const { email, password } = req.body;
      const response = await authServices.login(email, password);
      return res
        .status(StatusCodes.OK)
        .send(
          new ResponseWrapper(
            response,
            StatusCodes.OK.toString(),
            AUTH_RESPONSES.SIGNIN_SUCCESS,
          ),
        );
    } catch (error) {
      next(error);
    }
  },
);

authRouter.post(
  "/forgot-password",
  validateForgotPassword,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email } = req.body;
      const response = await authServices.forgotPassword(email);
      return res
        .status(StatusCodes.OK)
        .send(new ResponseWrapper({}, StatusCodes.OK.toString(), response));
    } catch (error) {
      next(error);
    }
  },
);

authRouter.get(
  "/refresh-token",
  validateRefreshToken,
  authorizeRefreshToken,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      logger.info(`refresh token routes fn`);
      const { userId } = (req as any).user;
      const response = await authServices.refreshToken(userId);
      return res
        .status(StatusCodes.OK)
        .send(new ResponseWrapper(response, StatusCodes.OK.toString()));
    } catch (error) {
      next(error);
    }
  },
);
authRouter.get(
  "/google/callback",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      logger.info("reached routes");
      // http://localhost:4000/auth/google/callback?iss=https%3A%2F%2Faccounts.google.com&code=4%2F0Aci98E-62pKQSMsa4fgqu05iTwyx7XAJT9jvFgpDrZJMJFJh6zhqFErV6mVExxjAqa2NJw&scope=email+profile+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.profile+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+openid&authuser=0&prompt=consent
      const { code } = req.query;
      logger.info(`received code in routes : ${code}`);
      const response = await authServices.getGoogleTokens(
        code?.toString() || "",
      );
      return res
        .status(StatusCodes.OK)
        .send(new ResponseWrapper(response, StatusCodes.OK.toString()));
    } catch (error) {
      next(error);
    }
  },
);

authRouter.get(
  "/verify-email",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { token } = req.query;
      logger.info(
        `received token in routes : ${token} ${JSON.stringify(req.query)}`,
      );
      const response = await authServices.verifyUserEmail(
        token?.toString() || "",
      );
      return res
        .status(StatusCodes.OK)
        .send(new ResponseWrapper(response, StatusCodes.OK.toString()));
    } catch (error) {
      next(error);
    }
  },
);
