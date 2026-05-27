import { logger } from "../app.ts";
import todoServices from "../todo/todo.services.ts";
import type { ITodoSummary } from "./todo.summary.types.ts";

const getUserTodoSummary = async (userId: string): Promise<ITodoSummary> => {
  try {
    const todos = await todoServices.getTodos(userId, {}, "1", "1000");
    if (!todos) {
      return {
        totalTodos: 0,
        completedTodos: 0,
        pendingTodos: 0,
        overdueTodos: 0,
      };
    }
    const totalTodos = todos.count;

    const completedTodos = todos.rows.filter((todo) => {
      return todo.get("status").toLowerCase() === "done";
    }).length;
    const pendingTodos = todos.rows.filter(
      (todo) => todo.get("status").toLowerCase() === "todo",
    ).length;
    const overdueTodos = todos.rows.filter(
      (todo) =>
        todo.get("status").toLowerCase() !== "done" &&
        new Date(todo.get("dueDate")) < new Date(),
    ).length;
    return {
      totalTodos,
      completedTodos: completedTodos,
      pendingTodos: pendingTodos,
      overdueTodos: overdueTodos,
    };
  } catch (error) {
    throw error;
  }
};

export default { getUserTodoSummary };
