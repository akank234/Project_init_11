import { METHODS } from "http";
import { authRouter } from "../auth/auth.routes.ts";
import { todoRouter } from "../todo/todo.routes.ts";
import { Methods, type IExcludedPaths } from "../utitlity/authorization.ts";
import { Routes } from "./route.types.ts";
import path from "path";
import { userRouter } from "../users/users.routes.ts";
import { reminderRouter } from "../reminders/reminders.routes.ts";

export const registeredRoutes: Routes[] = [
  new Routes("/auth", authRouter),
  new Routes("/user", userRouter),
  new Routes("/todo", todoRouter),
  new Routes("/reminders", reminderRouter),
];

export const excludedRoutes: IExcludedPaths[] = [
  { path: "/auth/sign-up", method: Methods.POST },
  { path: "/auth/login", method: Methods.POST },
  { path: "/auth/forgot-password", method: Methods.POST },
  { path: "/user/reset-password", method: Methods.POST },
  { path: "/auth/google", method: Methods.GET },
  { path: "/auth/google/callback", method: Methods.GET },
  { path: "/auth/verify-email", method: Methods.GET },
];
export const rateLimitIncludedRoutes: IExcludedPaths[] = [
  { path: "/auth/login", method: Methods.POST },
  { path: "/auth/forgot-password", method: Methods.POST },
  { path: "/user/reset-password", method: Methods.POST },
  { path: "/auth/verify-email", method: Methods.GET },
  { path: "/todo", method: Methods.POST },
];
