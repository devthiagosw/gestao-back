import jwt, { JwtPayload } from 'jsonwebtoken';
import appConfig from '../config';
import { Role } from '../enums/Role';

interface AuthPayload extends JwtPayload {
  id: string;
  role: Role;
}

export class JwtService {
  private static readonly secret = appConfig.jwt.secret;
  private static readonly expiresIn = appConfig.jwt.expiresIn;

  static generateToken(payload: { id: string, role: Role }): string {
    return jwt.sign(payload, this.secret, { expiresIn: '1d' });
  }

  static verifyToken(token: string): AuthPayload | null {
    try {
      const decoded = jwt.verify(token, this.secret) as AuthPayload;
      return decoded;
    } catch (error) {
      // O token é inválido (expirado, malformado, etc.)
      return null;
    }
  }
} 