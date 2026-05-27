import type { Request, Response, NextFunction } from "express";
import z from "zod";
import { TODO_RESPONSES } from "./todo_constants.ts";
import { TodoPriority, TodoCategory, TodoStatus } from "./todo.types.ts";
import { AppError } from "../common/error-handler/app-error.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../common/error-handler/error-constants.ts";
import { enumValidator } from "../utitlity/utitlity.service.ts";

const createTodoSchema = z.object({
  title: z
    .string()
    .nonempty(TODO_RESPONSES.TITLE_REQUIRED)
    .min(3, TODO_RESPONSES.TITLE_MIN_LENGTH),
  category: enumValidator(TodoCategory).optional(),
  priority: enumValidator(TodoPriority).optional(),
  subtitle: z
    .string()
    .min(3, TODO_RESPONSES.SUBTITLE_MIN_LENGTH)
    .or(z.literal(""))
    .optional(),
  status: enumValidator(TodoStatus).optional(),
  dueDate: z.iso.datetime().optional(),
});

export const validateCreateTodo = (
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
    } else {
      const result = createTodoSchema.safeParse(req.body);
      if (!result.success) {
        throw new AppError(
          ERROR_CODES.BAD_REQUEST,
          result.error.issues.map((err) => err.message),
        );
      } else {
        next();
      }
    }
  } catch (error) {
    next(error);
  }
};

const deleteTodoSchema = z.object({
  id: z.string().nonempty(TODO_RESPONSES.ID_REQUIRED),
});
export const validateDeleteTodo = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.query) {
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        appErrorList[ERROR_CODES.BAD_REQUEST],
      );
    } else {
      const result = deleteTodoSchema.safeParse(req.query);
      if (!result.success) {
        throw new AppError(
          ERROR_CODES.BAD_REQUEST,
          result.error.issues.map((err) => err.message),
        );
      } else {
        next();
      }
    }
  } catch (error) {
    next(error);
  }
};
const updateTodoSchema = z.object({
  title: z
    .string()
    .min(3, TODO_RESPONSES.TITLE_MIN_LENGTH)
    .or(z.literal(""))
    .optional(),
  subtitle: z
    .string()
    .min(3, TODO_RESPONSES.SUBTITLE_MIN_LENGTH)
    .or(z.literal(""))
    .optional(),
  category: enumValidator(TodoCategory).optional(),
  priority: enumValidator(TodoPriority).optional(),
  status: enumValidator(TodoStatus).optional(),
});

export const validateUpdateTodo = (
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
    } else {
      const result = updateTodoSchema.safeParse(req.body);
      if (!result.success) {
        throw new AppError(
          ERROR_CODES.BAD_REQUEST,
          result.error.issues.map((err) => err.message),
        );
      } else {
        next();
      }
    }
  } catch (error) {
    next(error);
  }
};

export const validateFiltersQueryParam = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.query || Object.keys(req.query).length <= 2) {
      next();
    } else {
      const result = updateTodoSchema.safeParse(req.query);
      if (!result.success) {
        throw new AppError(
          ERROR_CODES.BAD_REQUEST,
          result.error.issues.map((err) => err.message),
        );
      } else {
        next();
      }
    }
  } catch (error) {
    next(error);
  }
};
