import type { Application } from "express";
import { registeredRoutes } from "./routes.data.ts";
import { errorHandler } from "../common/error-handler/error-handler.ts";
import { logger } from "../app.ts";

export const registerRoutes = (app: Application) => {
  for (const route of registeredRoutes) {
    logger.info(`Registering: ${route.route}`);
    app.use(route.route, route.router);
  }
  app.use(errorHandler);
};
