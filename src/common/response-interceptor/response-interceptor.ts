import { createNamespace } from "cls-hooked";
import type { Request, Response, NextFunction } from "express";
import http from "http";

const responseInterceptor = createNamespace("responseInterceptor");
export const resInterceptor = (
  data: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = res.statusCode;
  const status = (http as any)[statusCode];
  responseInterceptor.run(() => {
    responseInterceptor.set("statusCode", statusCode);
    responseInterceptor.set("status", status);
    responseInterceptor.set("reqMethod", req.method);
    responseInterceptor.set("pathUrl", req.url);
  });
  next();
};
