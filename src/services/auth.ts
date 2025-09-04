import { QueryResult } from "pg";
import { pool } from "../database/db";
import bcrypt, { compare } from "bcrypt";
import type {
  GetUserLogin,
  LoginRequest,
  RegisterRequest,
  RegisterResponse,
  UserLogin,
  UserProfile,
} from "../schemas/auth";

export async function CreateUser(
  req: RegisterRequest
): Promise<RegisterResponse> {
  const { name, email, password, gender } = req;
  const hashPassword: string = await bcrypt.hash(password, 10);

  const query = `
  INSERT INTO win.users (name, email, password, gender)
  VALUES ($1, $2, $3, $4)
  RETURNING id, name, email, gender
  `;
  const values = [name, email, hashPassword, gender];
  try {
    const result: QueryResult<RegisterResponse> = await pool.query(
      query,
      values
    );
    return result.rows[0];
  } catch (err) {
    throw err;
  }
}

export async function VerifyUser(req: LoginRequest): Promise<UserLogin> {
  const { email, password } = req;

  const query = `
  SELECT id, name, email, password FROM win.users 
  WHERE email = $1
  `;
  const values = [email];

  const user = await pool.query<GetUserLogin>(query, values);
  if (!user.rows[0]) throw new Error("incorrect email or password");

  const isMatch = await compare(req.password, user.rows[0].password);
  if (!isMatch) throw new Error("Incorrect email or password");

  const payload: UserLogin = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
  };
  return payload;
}

export async function GetUser(userId: string): Promise<UserProfile> {
  const query = `
  SELECT id, name, email, gender FROM win.users 
  WHERE id = $1
  `;
  const values = [userId];
  const user = await pool.query<UserProfile>(query, values);
  return user.rows[0];
}
