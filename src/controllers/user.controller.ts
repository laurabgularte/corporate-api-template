import { Request, Response, NextFunction } from "express";
import { UserService } from "../services/user.service";
import { paginationSchema } from "../schemas/user.schema";
import { AppError } from "../errors/app-error";

export class UserController {
  constructor(private userService: UserService) {}

  create = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const newUser = await this.userService.createUser(req.body);
      res.status(201).json({ status: "success", data: newUser });
    } catch (error) {
      next(error);
    }
  };

  getById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const user = await this.userService.getUserById(req.params.id);
      res.status(200).json({ status: "success", data: user });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const query = paginationSchema.safeParse(req.query);
      if (!query.success) {
        throw new AppError("Paginação inválida: use page >= 1 e limit de 1 a 100");
      }
      const { page, limit } = query.data;
      const users = await this.userService.getAllUsers();
      const start = (page - 1) * limit;
      res.status(200).json({
        status: "success",
        data: users.slice(start, start + limit),
        pagination: { page, limit, total: users.length },
      });
    } catch (error) {
      next(error);
    }
  };
}
