import { createHash, timingSafeEqual } from "crypto";
import { Request, Response, NextFunction } from "express";
import { env } from "../config/env";
import { UnauthorizedError } from "../errors/app-error";

const hash = (value: string) => createHash("sha256").update(value).digest();

export const authMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const apiKey = req.headers["x-api-key"];

  if (typeof apiKey !== "string" ||
    !timingSafeEqual(hash(apiKey), hash(env.API_KEY))) {
    throw new UnauthorizedError(
      "Chave de API inválida ou ausente no cabeçalho X-API-KEY",
    );
  }

  next();
};
