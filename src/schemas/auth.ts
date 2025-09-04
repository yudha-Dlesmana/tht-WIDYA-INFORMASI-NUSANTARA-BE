import z from "zod";

export const RegisterSchema = z.object({
  name: z
    .string()
    .min(2, "Minimal 2 karakter")
    .max(100, "Maksimal 100 karakter"),
  email: z.email("Email tidak valid").max(255, "Maksimal 255 karakter"),
  password: z
    .string()
    .min(6, "Minimal 6 karkter")
    .max(100, "Maksimal 100 karakter"),
  gender: z.enum(["male", "female"]),
});

export type RegisterRequest = z.infer<typeof RegisterSchema>;

export type RegisterResponse = {
  id: string;
  name: string;
  email: string;
  gender: "male" | "female";
};

export const LoginSchema = z.object({
  email: z.email("Email tidak valid").max(255, "Maksimal 255 karakter"),
  password: z
    .string()
    .min(6, "Minimal 6 karkter")
    .max(100, "Maksimal 100 karakter"),
});
export type LoginRequest = z.infer<typeof LoginSchema>;

export type GetUserLogin = {
  id: string;
  name: string;
  email: string;
  password: string;
};

export type UserLogin = {
  id: string;
  name: string;
  email: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  gender: string;
};

export type LoginResponse = {
  name: string;
  email: string;
  token: string;
};
