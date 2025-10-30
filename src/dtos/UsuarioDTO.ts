import { z } from 'zod';
import { Role } from '../enums/Role';

export const createUserSchema = z.object({
  body: z.object({
    nome: z.string().min(3),
    email: z.string().email(),
    senha: z.string().min(6),
    role: z.nativeEnum(Role).optional(),
  }),
}); 