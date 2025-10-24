import type { CookieMap } from "set-cookie-parser";

export const adminUser = {
  displayName: "Admin",
  email: "admin@example.com",
  loginName: "admin",
  password: "password-password"
};

export const normalUser = {
  displayName: "User",
  email: "user@example.com",
  loginName: "user",
  password: "password-password"
};

export const cookie: { admin: CookieMap } = { admin: {} };
