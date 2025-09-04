import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export interface UserPayload {
  id: string;
}

const JWT_SECRET = process.env.JWT_SECRET as string;

export function signToken(payload: UserPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "24h" });
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET) as UserPayload;
}
