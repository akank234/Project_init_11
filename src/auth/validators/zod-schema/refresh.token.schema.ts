import z from "zod";
import { AUTH_RESPONSES } from "../../auth.constants.ts";

export const refreshTokenSchema = z.object({
  refreshToken: z
    .string(AUTH_RESPONSES.REFRESH_TOKEN_IS_REQUIRED)
    .nonempty(AUTH_RESPONSES.REFRESH_TOKEN_SHOULD_NOT_BE_EMPTY),
});
