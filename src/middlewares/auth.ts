import { Request, Response, NextFunction } from 'express';
import { JwtService } from '../services/JwtService';
import { Role } from '../enums/Role';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: Role;
  };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token de autenticação não fornecido ou malformado.' });
  }

  const token = authHeader.substring(7); // Remove "Bearer "

  const userPayload = JwtService.verifyToken(token);

  if (!userPayload) {
    return res.status(401).json({ message: 'Token inválido ou expirado.' });
  }

  req.user = userPayload;
  next();
}; 