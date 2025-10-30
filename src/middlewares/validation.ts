import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { BadRequestError } from '../errors/ApiError';

export const validate =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join('; ');
        next(new BadRequestError(`Erro de validação: ${errorMessages}`));
      } else {
        next(error);
      }
    }
  }; 