import type { Order } from "sequelize";
import { AppError } from "../common/error-handler/app-error.ts";
import { ERROR_CODES } from "../common/error-handler/error-constants.ts";
import { TodoModel } from "./todo.model.ts";
import type { ITodo } from "./todo.types.ts";

const findOne = async (condition: any) => {
  try {
    return await TodoModel.findOne(condition);
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};
const getTodos = async (
  condition: any,
  limit: number,
  offset: number,
  sort: Order,
) => {
  try {
    return await TodoModel.findAndCountAll({
      where: condition,
      limit,
      // offset,
      order: sort,
    });
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};
const addTodo = async (todo: ITodo, id: string) => {
  try {
    const payload: any = {
      ...todo,
      title: todo.title,
      createdBy: id,
    };
    await TodoModel.create(payload);
    return;
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};

const deleteTodo = async (condition: any) => {
  try {
    await TodoModel.destroy(condition);
    return;
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};
const updateTodo = async (todo: any, condition: any) => {
  try {
    await TodoModel.update(todo, condition);
    return;
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};
export default {
  getTodos,
  addTodo,
  deleteTodo,
  findOne,
  updateTodo,
};
