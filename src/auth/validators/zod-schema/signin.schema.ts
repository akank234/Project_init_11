import z from "zod";
import { AUTH_RESPONSES } from "../../auth.constants.ts";

export const signInSchema = z.object({
  email: z.email(AUTH_RESPONSES.INVALID_EMAIL_FORMAT),
  password: z
    .string()
    .nonempty(AUTH_RESPONSES.PASSWORD_IS_REQUIRED)
    .min(6, AUTH_RESPONSES.PASSWORD_MIN_LENGTH),
});
