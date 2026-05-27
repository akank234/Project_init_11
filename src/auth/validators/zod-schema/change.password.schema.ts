import z from "zod";
import { AUTH_RESPONSES } from "../../auth.constants.ts";

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .nonempty(AUTH_RESPONSES.BOTH_CURRENT_AND_NEW_PASSWORD_REQUIRED)
    .min(6, AUTH_RESPONSES.PASSWORD_MIN_LENGTH),
  newPassword: z
    .string()
    .nonempty(AUTH_RESPONSES.BOTH_CURRENT_AND_NEW_PASSWORD_REQUIRED)
    .min(6, AUTH_RESPONSES.PASSWORD_MIN_LENGTH),
});
