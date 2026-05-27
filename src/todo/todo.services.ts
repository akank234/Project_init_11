import todoRepository from "./todo.repository.ts";
import {
  ITodoResponse,
  TodoCategory,
  TodoPriority,
  TodoStatus,
  type ITodo,
  type ITodoFilterTypes,
} from "./todo.types.ts";
import { AppError } from "../common/error-handler/app-error.ts";
import { TODO_RESPONSES } from "./todo_constants.ts";
import { ERROR_CODES } from "../common/error-handler/error-constants.ts";
import type { Order } from "sequelize";
import { redisClient } from "../config/redis-client.ts";
import redisUtils from "../common/constants/redis-utils.ts";
import { TodoModel } from "./todo.model.ts";
import { APP_CONSTANTS } from "../common/constants/app.constants.ts";
import { logger } from "../app.ts";
import redisKeys from "../common/redis.keys.ts";
import remindersServices from "../reminders/reminders.services.ts";
import type { IReminders } from "../reminders/reminders.types.ts";

const getTodos = async (
  id: string,
  filter: ITodoFilterTypes,
  page?: string,
  top?: string,
) => {
  try {
    const pageNumber = page ? parseInt(page as string) : 1;

    const requestedOffset = parseInt(top || `${APP_CONSTANTS.PAGE_SIZE}`);
    const offset =
      (pageNumber - 1) * (requestedOffset || APP_CONSTANTS.PAGE_SIZE);

    const where: any = { createdBy: id };
    if (filter.category) where.category = filter.category;
    if (filter.status) where.status = filter.status;
    if (filter.priority) where.priority = filter.priority;
    const [rawField, rawOrder] = (filter.sortBy || "").split(":");

    const field =
      rawField && rawField.trim().length > 0 ? rawField : "createdAt";

    const order =
      rawOrder?.toUpperCase() === APP_CONSTANTS.ASC_SORTING_ORDER
        ? APP_CONSTANTS.ASC_SORTING_ORDER
        : APP_CONSTANTS.DESC_SORTING_ORDER;

    const sort: Order = [[field, order]];
    const shouldFetchFromCache = !_shouldFetchFromDb(
      await redisUtils.getCachedDataFromKey(redisKeys.todoListCachingKey(id)),
      offset,
      where,
      order,
    );
    if (shouldFetchFromCache) {
      logger.info(`fetching todos from cache for user ${id}`);
      const cachedTodo = await redisUtils.getCachedDataFromKey(
        redisKeys.todoListCachingKey(id),
      );
      if (cachedTodo) {
        logger.info(`fetching todos from cache for user ${id}`);
        return new ITodoResponse(cachedTodo, cachedTodo.length);
      }
    }
    const todo = await todoRepository.getTodos(
      where,
      requestedOffset,
      offset,
      sort,
    );
    _addTodosInCache(offset, where, order, id, todo.rows);

    return new ITodoResponse(todo.rows, todo.count);
  } catch (error) {
    throw error;
  }
};

const createTodo = async (todoToAdd: ITodo, id: string) => {
  try {
    const todo = {
      title: todoToAdd.title,
      category: todoToAdd.category || TodoCategory.other,
      priority: todoToAdd.priority || TodoPriority.minor,
      subtitle: todoToAdd.subtitle,
      status: todoToAdd.status || TodoStatus.todo,
      dueDate: todoToAdd.dueDate,
    } as ITodo;
    await todoRepository.addTodo(todo, id);
    await getTodos(id, {});

    if (todo.dueDate) {
      const dueDate = new Date(todo.dueDate);
      const reminder = {
        title: todo.title,
        subTitle: todo.subtitle,
        reminderType: "fixed",
        time: new Date(
          dueDate.getTime() - APP_CONSTANTS.REMINDER_LEAD_TIME_IN_MS,
        ),
      } as IReminders;

      await remindersServices.addReminder(reminder, id);
    }
    return TODO_RESPONSES.TODO_CREATED;
  } catch (error) {
    throw error;
  }
};

const deleteTodo = async (id: string, userId: string) => {
  try {
    await todoRepository.deleteTodo({ where: { id: id } });
    await redisClient.DEL(redisKeys.todoListCachingKey(userId));
    await getTodos(userId, {});
    return TODO_RESPONSES.TODO_DELETED;
  } catch (error) {
    throw error;
  }
};

const updateTodo = async (todo: ITodo, id: string, userId: string) => {
  try {
    const doesTodoExist = await todoRepository.findOne({ where: { id } });
    if (!doesTodoExist) {
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        TODO_RESPONSES.TODO_NOT_FOUND,
      );
    }
    const existingTodoData = doesTodoExist.get();
    if (existingTodoData.createdBy !== userId) {
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        TODO_RESPONSES.TODO_NOT_FOUND,
      );
    }
    await todoRepository.updateTodo(
      {
        ...todo,
      },
      { where: { id } },
    );
    const updatedTodo = await todoRepository.findOne({ where: { id } });
    await _updateTodoInCache(updatedTodo, userId);
    return TODO_RESPONSES.TODO_UPDATED;
  } catch (error) {
    throw error;
  }
};

const _addTodosInCache = async (
  offset: number,
  where: object,
  order: string,
  userId: string,
  todo: TodoModel[],
) => {
  if (offset === 0 && Object.keys(where).length <= 1 && order === "DESC") {
    const cachedTodo = await redisUtils.getCachedDataFromKey(
      redisKeys.todoListCachingKey(userId),
    );
    if (cachedTodo) {
      await redisClient.del(redisKeys.todoListCachingKey(userId));
    }
    await redisClient.SET(
      redisKeys.todoListCachingKey(userId),
      JSON.stringify(todo.slice(0, APP_CONSTANTS.PAGE_SIZE)),
      {
        expiration: {
          type: "EX",
          value: APP_CONSTANTS.TODO_LIST_CACHE_EXPIRATION_TIME_IN_SECONDS,
        },
      },
    );
  }
};

const _updateTodoInCache = async (updatedData: TodoModel, userId: string) => {
  try {
    const redisKey = redisKeys.todoListCachingKey(userId);
    let existingData: TodoModel[] =
      await redisUtils.getCachedDataFromKey(redisKey);

    if (existingData) {
      const indexOfExistingTodo = existingData.findIndex((element) => {
        return element.id === updatedData.toJSON().id;
      });

      if (indexOfExistingTodo !== -1) {
        existingData[indexOfExistingTodo] = updatedData;
        await redisUtils.addDataInCache(redisKey, existingData);

        await redisUtils.getCachedDataFromKey(
          redisKeys.todoListCachingKey(userId),
        );
      }
    }
  } catch (error) {
    logger.error(`Error in fetching and updating todo from cache : ${error}`);
    throw error;
  }
};
const _shouldFetchFromDb = (
  cachedData: any,
  offset: number,
  where: object,
  order: string,
) => {
  if (!cachedData) {
    return true;
  }
  if (offset !== 0 || Object.keys(where).length > 1 || order !== "DESC") {
    return true;
  }
};

export default {
  getTodos,
  createTodo,
  deleteTodo,
  updateTodo,
};
