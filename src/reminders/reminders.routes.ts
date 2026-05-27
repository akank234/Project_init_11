import {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import reminderService from "./reminders.services.ts";
import { StatusCodes } from "../common/constants/status.codes.ts";
import { ResponseWrapper } from "../common/response-interceptor/response-wrapper.ts";
import { validateAddReminder } from "./validator/create.reminder.middleware.ts";
import type { IReminders } from "./reminders.types.ts";
import { logger } from "../app.ts";
import { RouteConstants } from "../common/constants/route.constants.ts";

export const reminderRouter = Router();

reminderRouter.get(
  "/",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = (req as any).user;
      logger.info(`fetching reminders for user ${userId}`);
      const response = await reminderService.getReminders(userId);
      return res
        .status(StatusCodes.OK)
        .send(new ResponseWrapper(response, StatusCodes.OK.toString()));
    } catch (error) {
      next(error);
    }
  },
);

reminderRouter.post(
  `${RouteConstants.REMINDER.CREATE}/:id`,
  validateAddReminder,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { reminderType, title, subTitle, time, interval } = req.body;
      const { userId } = (req as any).user;
      const response = await reminderService.addReminder(
        {
          reminderType: reminderType,
          title: title,
          subTitle: subTitle,
          time: time,
          interval: interval,
        },
        userId,
      );
      return res
        .status(StatusCodes.OK)
        .send(
          new ResponseWrapper({}, StatusCodes.CREATED.toString(), response),
        );
    } catch (error) {
      throw error;
    }
  },
);

reminderRouter.delete(
  `${RouteConstants.REMINDER.DELETE}/:id`,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { userId } = (req as any).user;
      const response = await reminderService.deleteReminder(
        id?.toString() || "",
        userId,
      );
      return res
        .status(StatusCodes.OK)
        .send(new ResponseWrapper({}, StatusCodes.OK.toString(), response));
    } catch (error) {
      next(error);
    }
  },
);
reminderRouter.patch(
  `${RouteConstants.REMINDER.UPDATE}/:id`,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      logger.info(
        `update reminder request body -- ${JSON.stringify(req.body)}`,
      );
      const { id } = req.params;
      const { userId } = (req as any).user;
      const { title, subTitle, time, interval } = req.body;
      const response = await reminderService.updateReminder(
        <IReminders>{
          title,
          subTitle,
          time,
          interval,
        },
        id?.toString() || "",
        userId,
      );
      return res
        .status(StatusCodes.OK)
        .send(new ResponseWrapper({}, StatusCodes.OK.toString(), response));
    } catch (error) {
      next(error);
    }
  },
);
