import { Request, Response, NextFunction } from "express";
import { AnyZodObject, ZodError } from "zod";
import { AppError } from "../errors/app-error";

export const validate = (schema: AnyZodObject) => {
  return async (
    req: Request,
    _res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const parsed = await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      if (parsed.body) req.body = parsed.body;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const issues = error.errors
          .map((err) => `${err.path.join(".")}: ${err.message}`)
          .join(", ");
        next(new AppError(`Dados de entrada inválidos: [${issues}]`, 400));
      } else {
        next(error);
      }
    }
  };
};
