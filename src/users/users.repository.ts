import { UserModel } from "./user.model.ts";
import type { IUser } from "./users.types.ts";
import { AppError } from "../common/error-handler/app-error.ts";
import { ERROR_CODES } from "../common/error-handler/error-constants.ts";
import { logger } from "../app.ts";
import { AuthProvider } from "../auth/auth.types.ts";
import type { Transaction } from "sequelize";

const findUser = async (condition: any) => {
  try {
    return await UserModel.findOne(condition);
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};
const createUser = async (user: IUser, transaction?: Transaction) => {
  try {
    const { email, password, role, name, provider } = user;

    const newUser = await UserModel.create(
      {
        email,
        password: password ?? null,
        role,
        name,
        createdBy: email,
        provider: provider || AuthProvider.regular,
      },
      {
        transaction: transaction ?? null,
      },
    );

    return newUser;
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};
const updatePassword = async (newPassword: string, id: string) => {
  try {
    return await UserModel.update({ password: newPassword }, { where: { id } });
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};
const updateUser = async (updatedFields: Partial<IUser>, where: any) => {
  try {
    return await UserModel.update(updatedFields, where);
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};
const findAll = async () => {
  try {
    return await UserModel.findAll();
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR, error);
  }
};
export default {
  findUser,
  createUser,
  updatePassword,
  updateUser,
  findAll,
};
