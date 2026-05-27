import {
  Router,
  type Response,
  type Request,
  type NextFunction,
} from "express";
import todoServices from "./todo.services.ts";
import { StatusCodes } from "../common/constants/status.codes.ts";
import { ResponseWrapper } from "../common/response-interceptor/response-wrapper.ts";
import {
  validateCreateTodo,
  validateDeleteTodo,
  validateFiltersQueryParam,
  validateUpdateTodo,
} from "./todo.validator.ts";
import type { ITodo, ITodoFilterTypes } from "./todo.types.ts";
import { RouteConstants } from "../common/constants/route.constants.ts";

export const todoRouter = Router();

todoRouter.get(
  "/",
  validateFiltersQueryParam,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, top, status, priority, sortBy, order, category } =
        req.query;
      const { userId } = (req as any).user;
      const response = await todoServices.getTodos(
        userId,
        {
          status: status,
          priority: priority,
          sortBy: sortBy,
          order: order,
          category: category,
        } as ITodoFilterTypes,
        page?.toString(),
        top?.toString(),
      );
      return res
        .status(StatusCodes.OK)
        .send(new ResponseWrapper(response, StatusCodes.OK.toString()));
    } catch (error) {
      next(error);
    }
  },
);

todoRouter.post(
  RouteConstants.TODO.CREATE,
  validateCreateTodo,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reqData = req.body as ITodo;
      const { userId } = (req as any).user;
      const successMessage = await todoServices.createTodo(reqData, userId);
      return res
        .status(StatusCodes.CREATED)
        .send(
          new ResponseWrapper(
            {},
            StatusCodes.CREATED.toString(),
            successMessage,
          ),
        );
    } catch (error) {
      next(error);
    }
  },
);

todoRouter.delete(
  `${RouteConstants.TODO.DELETE}/:id`,
  validateDeleteTodo,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.query;
      const { userId } = (req as any).user;
      const successMessage = await todoServices.deleteTodo(
        id?.toString() || "",
        userId,
      );
      return res
        .status(StatusCodes.DELETE)
        .send(
          new ResponseWrapper(
            {},
            StatusCodes.DELETE.toString(),
            successMessage,
          ),
        );
    } catch (error) {
      next(error);
    }
  },
);

todoRouter.patch(
  `${RouteConstants.TODO.UPDATE}/:id`,
  validateUpdateTodo,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id as string;
      const { userId } = (req as any).user;
      const successMessage = await todoServices.updateTodo(
        req.body,
        id,
        userId,
      );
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
