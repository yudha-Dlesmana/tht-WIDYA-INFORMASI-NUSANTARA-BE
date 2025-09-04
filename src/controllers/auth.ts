import type { Request, Response, NextFunction } from "express";
import {
  LoginResponse,
  LoginSchema,
  RegisterResponse,
  RegisterSchema,
  UserLogin,
} from "../schemas/auth";
import { CreateUser, GetUser, VerifyUser } from "../services/auth";
import { createResponse } from "../Utils/Response";
import { signToken } from "../Utils/Jwt";

export async function Register(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    RegisterSchema.parse(req.body);
    const user: RegisterResponse = await CreateUser(req.body);
    res.status(201).json(createResponse(201, "success", user));
  } catch (err) {
    next(err);
  }
}

export async function Login(req: Request, res: Response, next: NextFunction) {
  try {
    LoginSchema.parse(req.body);
    const user: UserLogin = await VerifyUser(req.body);
    const token = signToken({ id: user.id });
    const payload: LoginResponse = {
      name: user.name,
      email: user.email,
      token,
    };

    res.status(200).json(createResponse(200, "success", payload));
  } catch (err) {
    next(err);
  }
}

export async function Profile(req: Request, res: Response, next: NextFunction) {
  const userId = (req as any).user.id;
  const user = await GetUser(userId);

  res.status(200).json(createResponse(200, "success", user));
}
