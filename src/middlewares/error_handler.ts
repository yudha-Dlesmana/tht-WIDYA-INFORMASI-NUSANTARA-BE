import { DatabaseError } from "pg";
import { ZodError } from "zod";
import { NextFunction, Request, Response } from "express";
import { createResponse } from "../Utils/Response";

export function ErrorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof DatabaseError) {
    res.status(500).json(
      createResponse(500, err.message, {
        name: err.name,
        column: err.column,
      })
    );
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json(
      createResponse(400, err.message, {
        name: err.name,
      })
    );
    return;
  }

  if (err instanceof Error) {
    res.statusCode = 400;
    res.statusMessage = "Bad Request";
    res.json(
      createResponse(400, err.message, {
        name: err.name,
      })
    );
    return;
  }

  res.status(500).json({ message: "UnknownError" });
}
