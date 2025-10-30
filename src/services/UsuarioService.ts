import Usuario from '../database/models/Usuario';
import { UsuarioRepository } from '../repositories/UsuarioRepository';
import bcrypt from 'bcrypt';
import { NotFoundError } from '../errors/ApiError';

export class UsuarioService {
  static async getAll(): Promise<Usuario[]> {
    return UsuarioRepository.findAll();
  }

  static async getById(id: string): Promise<Usuario> {
    const usuario = await UsuarioRepository.findById(id);
    if (!usuario) {
      throw new NotFoundError('Usuário não encontrado');
    }
    return usuario;
  }

  static async create(data: Partial<Usuario>): Promise<Usuario> {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.senha!, salt);

    const usuarioData = {
      ...data,
      senha: hashedPassword,
    };

    return UsuarioRepository.create(usuarioData);
  }

  static async update(id: string, data: Partial<Usuario>): Promise<Usuario> {
    const usuarioExistente = await UsuarioRepository.findById(id);
    if (!usuarioExistente) {
      throw new NotFoundError('Usuário não encontrado');
    }

    if (data.senha) {
      const salt = await bcrypt.genSalt(10);
      data.senha = await bcrypt.hash(data.senha, salt);
    }
    const usuarioAtualizado = await UsuarioRepository.update(id, data);
    if (!usuarioAtualizado) {
      throw new NotFoundError('Usuário não encontrado ao tentar atualizar.');
    }
    return usuarioAtualizado;
  }

  static async delete(id: string): Promise<boolean> {
    const usuarioExistente = await UsuarioRepository.findById(id);
    if (!usuarioExistente) {
      throw new NotFoundError('Usuário não encontrado');
    }
    return UsuarioRepository.delete(id);
  }
}
