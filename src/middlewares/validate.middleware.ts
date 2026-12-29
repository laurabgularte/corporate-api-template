import { Request, Response, NextFunction } from "express";
import { ZodObject, ZodError } from "zod";
import { AppError } from "../errors/app-error";

export const validate = (schema: ZodObject) => {
  return async (
    req: Request,
    _res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const parsed = (await schema.parseAsync({
  body: req.body,
  query: req.query,
  params: req.params,
})) as { body?: unknown };
      if (parsed.body) req.body = parsed.body;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const issues = error.issues
          .map((err) => `${err.path.join(".")}: ${err.message}`)
          .join(", ");
        next(new AppError(`Dados de entrada inválidos: [${issues}]`, 400));
      } else {
        next(error);
      }
    }
  };
};
