import z from "zod";
import { AUTH_RESPONSES } from "../../auth.constants.ts";

export const forgotPasswordSchema = z.object({
  email: z.email(AUTH_RESPONSES.EMAIL_IS_REQUIRED),
});
