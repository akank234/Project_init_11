/* eslint-disable @typescript-eslint/no-explicit-any */
import { logger } from "../../app.ts";
import { StatusCodes } from "../constants/status.codes.ts";
import { appErrorList } from "./error-constants.ts";

export class AppError extends Error {
  public status: number;
  public errorList: any;

  constructor(error: string, errorList: any) {
    super(appErrorList[error]?.message);
    this.status =
      appErrorList[error]?.status || StatusCodes.INTERNAL_SERVER_ERROR;
    this.errorList = errorList;
    logger.info(
      `AppError Constructor - error: ${error} ${errorList} ${this.status}`,
    );
    this.name = this.constructor.name;
  }
}
