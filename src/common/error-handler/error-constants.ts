import status from "http-status";

export const ERROR_CODES = {
  INTERNAL_SERVER_ERROR: "INTERNAL SERVER ERROR",
  BAD_REQUEST: "BAD REQUEST",
  BAD_GATEWAY: "BAD GATEWAY",
  CONFLICT: "CONFLICT",
  NOT_FOUND: "NOT FOUND",
  SOMETHING_WENT_WRONG: "SOMETHING WENT WRONG",
  INVALID_CREDENTIALS: "INVALID CREDENTIALS",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  TOO_MANY_REQUESTS: "TOO MANY REQUESTS",
};

export const appErrorList = {
  [ERROR_CODES.INTERNAL_SERVER_ERROR]: {
    status: status.INTERNAL_SERVER_ERROR,
    message: "INTERNAL SERVER ERROR",
  },
  [ERROR_CODES.BAD_REQUEST]: {
    status: status.BAD_REQUEST,
    message: "BAD REQUEST",
  },
  [ERROR_CODES.BAD_GATEWAY]: {
    status: status.BAD_GATEWAY,
    message: "BAD GATEWAY",
  },
  [ERROR_CODES.CONFLICT]: {
    status: status.CONFLICT,
    message: "CONFLICT",
  },
  [ERROR_CODES.NOT_FOUND]: {
    status: status.NOT_FOUND,
    message: "NOT FOUND",
  },
  [ERROR_CODES.SOMETHING_WENT_WRONG]: {
    status: status.INTERNAL_SERVER_ERROR,
    message: "SOMETHING WENT WRONG",
  },
  [ERROR_CODES.INVALID_CREDENTIALS]: {
    status: status.UNAUTHORIZED,
    message: "INVALID CREDENTIALS",
  },
  [ERROR_CODES.UNAUTHORIZED]: {
    status: status.UNAUTHORIZED,
    message: "UNAUTHORIZED",
  },
  [ERROR_CODES.FORBIDDEN]: {
    status: status.FORBIDDEN,
    message: "FORBIDDEN",
  },
  [ERROR_CODES.TOO_MANY_REQUESTS]: {
    status: status.TOO_MANY_REQUESTS,
    message: "TOO MANY REQUESTS",
  },
};
