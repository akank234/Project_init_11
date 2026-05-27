import { compareSync, hashSync } from "bcrypt";
import { AppError } from "../common/error-handler/app-error.ts";
import { ERROR_CODES } from "../common/error-handler/error-constants.ts";
import { DOT_ENV } from "../../config.env.ts";
import z from "zod";

export const hashPassword = (password: string): string => {
  try {
    return hashSync(password, parseInt(DOT_ENV.saltRounds));
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};

export const comparePassword = (
  password: string,
  hashedPassword: string,
): boolean => {
  try {
    return compareSync(password, hashedPassword);
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};

export const validateEnv = (env: Record<string, any>) => {
  const missingVars: string[] = [];

  for (const [key, value] of Object.entries(env)) {
    if (value === undefined || value === null || value === "") {
      missingVars.push(key);
    }
  }
  if (missingVars.length > 0) {
    throw new Error(`Missing environment variables: ${missingVars.join(", ")}`);
  }
};

export const enumValidator = <T extends Record<string, string>>(enumObj: T) => {
  const values = Object.values(enumObj) as [string, ...string[]];

  return z.preprocess((val) => {
    if (typeof val !== "string") return val;

    const match = values.find((v) => v.toLowerCase() === val.toLowerCase());

    return match ?? val;
  }, z.enum(values));
};
