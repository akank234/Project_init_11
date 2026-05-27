import type { AuthProvider } from "../auth/auth.types.ts";
import type { Roles } from "../roles/roles.types.ts";

export interface IUser {
  id?: string;
  name: string;
  email: string;
  password?: string | null;
  role: Roles;
  provider?: AuthProvider;
  isVerified?: boolean;
  createdBy?: string;
  updatedBy?: string;
  deletedBy?: string;
}

export interface IChangePassword {
  id: string;
  newPassword: string;
  confirmPassword: string;
  currentPassword?: string;
}
