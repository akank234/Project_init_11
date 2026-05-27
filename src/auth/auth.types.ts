export interface IAccessTokenPayload {
  userId: string;
  email: string;
  role: string;
}

export interface IRefreshTokenPayload {
  userId: string;
}

export const AuthProvider = {
  regular: "local",
  google: "google",
} as const;

export type AuthProvider = (typeof AuthProvider)[keyof typeof AuthProvider];
