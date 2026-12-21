import { DefaultItem } from "./default";
import type { Wallet } from "./wallet";

export const userRole = {
  Admin: "Admin",
  User: "User",
} as const;

export type UserRole = (typeof userRole)[keyof typeof userRole]; // reference the values of userRole

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends Omit<User, "id" | "roles"> {
  password: string;
  confirmPassword?: string;
  roles?: UserRole[];
}

export interface User extends DefaultItem {
  name: string;
  email: string;
  roles?: UserRole[]; // string[];
  wallets?: Wallet[];
  password?: string;

  imageUrl?: string;
}

export interface LoginResponse extends User {
  token: string;
  tokenExpiresAt?: number; // Unix timestamp in seconds
}
