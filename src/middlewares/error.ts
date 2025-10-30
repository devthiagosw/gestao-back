import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../errors/ApiError';

export const errorMiddleware = (
  error: Error & Partial<ApiError>,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = error.statusCode ?? 500;
  const message = error.statusCode ? error.message : 'Erro interno do servidor.';
  
  console.error(error); // Log do erro para depuração

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
  });
}; 