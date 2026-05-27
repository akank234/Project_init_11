import z from "zod";
import { AUTH_RESPONSES } from "../../auth.constants.ts";

export const signUpSchema = z.object({
  name: z
    .string()
    .nonempty(AUTH_RESPONSES.NAME_IS_REQUIRED)
    .min(3, AUTH_RESPONSES.NAME_MIN_LENGTH),
  email: z.email(AUTH_RESPONSES.INVALID_EMAIL_FORMAT),
  password: z.string().min(6, AUTH_RESPONSES.PASSWORD_MIN_LENGTH),
});
