import { AUTH_RESPONSES } from "../auth/auth.constants.ts";
import { AppError } from "../common/error-handler/app-error.ts";
import {
  appErrorList,
  ERROR_CODES,
} from "../common/error-handler/error-constants.ts";
import { sendMail } from "../common/email-service/email-service.ts";
import { comparePassword, hashPassword } from "../utitlity/utitlity.service.ts";
import usersRepo from "./users.repository.ts";
import type { IChangePassword, IUser } from "./users.types.ts";
import { DOT_ENV } from "../../config.env.ts";
import { EMAIL_SUBJECTS } from "../common/email-service/email-subject-constants.ts";
import { EMAIL_TEXT_CONSTANTS } from "../common/email-service/email-text_constants.ts";
import {
  registerUserEmailBody,
  sendEmailVerificationMailBody,
} from "../common/email-service/email-body.ts";
import { logger } from "../app.ts";
import { Roles } from "../roles/roles.types.ts";
import { UserModel } from "./user.model.ts";
import { emailVerificationRedirectURL } from "../common/constants/app.constants.ts";
import {
  generateJwt,
  generateJwtForEmailVerification,
} from "../utitlity/authorization.ts";
import { sequelize } from "../config/db-connection.ts";
import { tr } from "zod/locales";

const findUser = async (condition: any) => {
  return await usersRepo.findUser(condition);
};

const createUser = async (user: IUser): Promise<UserModel> => {
  try {
    const { email, password } = user;
    const doesUserExist = await findUser({ where: { email } });
    if (doesUserExist) {
      throw new AppError(
        ERROR_CODES.CONFLICT,
        AUTH_RESPONSES.EMAIL_IS_ALREADY_REGISTERED,
      );
    } else {
      logger.info(`user does not exist userservice ${password}`);
      let createdUser;
      const transaction = await sequelize.transaction();
      try {
        if (password) {
          createdUser = await usersRepo.createUser(
            {
              ...user,
              password: hashPassword(password!),
              role: Roles.user,
            },
            transaction,
          );
        } else {
          createdUser = await usersRepo.createUser(
            {
              ...user,
              role: Roles.user,
            },
            transaction,
          );
        }

        throw new AppError(ERROR_CODES.CONFLICT, "Testing rollback");
        logger.info(
          `created user now sending mail -- ${sendEmailVerificationMailBody(
            emailVerificationRedirectURL(
              generateJwtForEmailVerification({ email: email }),
            ),
          )},`,
        );
        const verificationUrl = emailVerificationRedirectURL(
          generateJwtForEmailVerification({ email: email }),
        );
        await transaction.commit();

        sendMail({
          from: DOT_ENV.systemEmail,
          to: email,
          subject: EMAIL_SUBJECTS.REGISTRATION_SUCCESSFUL,
          text: EMAIL_TEXT_CONSTANTS.WELCOME,
          html: sendEmailVerificationMailBody(verificationUrl),
        });
        logger.info(
          `sent mail now returning user -- ${JSON.stringify(createdUser)}`,
        );

        return createdUser;
      } catch (error) {
        await transaction.rollback();
        throw error;
      }
    }
  } catch (error) {
    throw error;
  }
};
const changePassword = async (requestData: IChangePassword) => {
  try {
    console.log(`users service change password`);
    if (requestData.confirmPassword !== requestData.newPassword) {
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        AUTH_RESPONSES.PASSWORD_AND_CONFIRM_PASSWORD_NOT_SAME,
      );
    }
    const user = await findUser({ where: { id: requestData.id } });
    if (!user) {
      throw new AppError(
        ERROR_CODES.BAD_REQUEST,
        appErrorList[ERROR_CODES.NOT_FOUND],
      );
    } else {
      const userData = user.get();
      const isPasswordSame = comparePassword(
        requestData.newPassword,
        userData.password!,
      );
      logger.warn(
        `isPassword same --- ${isPasswordSame} ${requestData.newPassword}`,
      );
      if (isPasswordSame) {
        throw new AppError(
          ERROR_CODES.CONFLICT,
          AUTH_RESPONSES.PASSWORD_REUSE_NOT_ALLOWED,
        );
      }

      await updatePassword(userData.id!, requestData.newPassword);
      return AUTH_RESPONSES.PASSWORD_CHANGED_SUCCESS;
    }
  } catch (error) {
    throw error;
  }
};
const resetPassword = async (changePasswordData: IChangePassword) => {
  try {
    return await changePassword(changePasswordData);
  } catch (error) {
    throw error;
  }
};

const updatePassword = async (id: string, newPassword: string) => {
  try {
    const hashedPassword = hashPassword(newPassword);
    await usersRepo.updatePassword(hashedPassword, id);
    return;
  } catch (error) {
    throw error;
  }
};
const markUserAsVerified = async (user: UserModel) => {
  try {
    logger.info(`marking user as verified for user ${user.email}`);
    console.log("USER TYPE:", typeof user.id);
    console.log("USER ID VALUE:", user.id);
    console.log("FULL USER:", JSON.stringify(user, null, 2));
    const { id } = user;
    await usersRepo.updateUser({ isVerified: true }, { where: { id } });
    return;
  } catch (error) {
    throw error;
  }
};
const getAllUsers = async () => {
  try {
    return await usersRepo.findAll();
  } catch (error) {
    throw error;
  }
};

export default {
  findUser,
  createUser,
  updatePassword,
  changePassword,
  resetPassword,
  markUserAsVerified,
  getAllUsers,
};
