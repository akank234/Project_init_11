/* eslint-disable @typescript-eslint/no-explicit-any */

import { getNamespace } from "cls-hooked";
import type { NextFunction, Request, Response } from "express";
import http from "http-status";
import { StatusCodes } from "../constants/status.codes.ts";
import { logger } from "../../app.ts";

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const responseInterceptor = getNamespace("responseInterceptor");

  if (!error) {
    return;
  } else if (error && error.errorList && error.errorList.status) {
    res.statusMessage = error.errorList.message;
    return res.status(error.errorList.status).send({
      error: {
        statusCode: error.errorList.status,
        status: (http as any)[error.errorList.status],
        message: error.errorList.message,
        reqMethod: responseInterceptor?.get("reqMethod"),
        pathUrl: responseInterceptor?.get("pathUrl"),
        timeStamp: new Date(),
      },
    });
  } else if (error && error.status) {
    res.statusMessage = error.message;
    return res.status(error.status).send({
      error: {
        statusCode: error.status,
        status: (http as any)[error.status],
        message: error.errorList,
        reqMethod: responseInterceptor?.get("reqMethod"),
        pathUrl: responseInterceptor?.get("pathUrl"),
        timeStamp: new Date(),
      },
    });
  }

  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
    error: {
      statusCode: error.status,
      status: (http as any)[error.status],
      message: error,
      reqMethod: responseInterceptor?.get("reqMethod"),
      pathUrl: responseInterceptor?.get("pathUrl"),
      timeStamp: new Date(),
    },
  });
};
