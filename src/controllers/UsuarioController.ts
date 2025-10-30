import { Request, Response, NextFunction } from 'express';
import { UsuarioService } from '../services/UsuarioService';
import Usuario from '../models/UsuarioModel';

export class UsuarioController {
  // GET /usuarios/me - Rota para pegar dados do usuário logado
  // Temporariamente retorna o primeiro usuário do banco
  static async getMe(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarios = await UsuarioService.getAll();
      if (usuarios.length === 0) {
        return res.status(404).json({ message: 'Nenhum usuário encontrado' });
      }
      // Omitir a senha do retorno
      const usuario = usuarios[0];
      const usuarioData = usuario.get ? usuario.get({ plain: true }) : usuario;
      const { senha, ...usuarioSemSenha } = usuarioData;
      res.json(usuarioSemSenha);
    } catch (error) {
      next(error);
    }
  }
  
  // POST /usuarios - Criar usuário é público
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      // Omitir campos que não devem ser passados na criação
      const { id, criadoEm, atualizadoEm, ...createDto } = req.body;
      const newUsuario = await UsuarioService.create(createDto);
      res.status(201).json(newUsuario);
    } catch (error) {
      next(error);
    }
  }

  // PUT /usuarios/me - Atualizar dados do usuário logado
  // Temporariamente atualiza o primeiro usuário
  static async updateMe(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarios = await UsuarioService.getAll();
      if (usuarios.length === 0) {
        return res.status(404).json({ message: 'Nenhum usuário encontrado' });
      }
      const usuarioId = usuarios[0].id;
      const updatedUsuario = await UsuarioService.update(usuarioId, req.body);
      res.json(updatedUsuario);
    } catch (error) {
      next(error);
    }
  }

  // DELETE /usuarios/me - Deletar o usuário logado
  // Temporariamente deleta o primeiro usuário (CUIDADO!)
  static async deleteMe(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarios = await UsuarioService.getAll();
      if (usuarios.length === 0) {
        return res.status(404).json({ message: 'Nenhum usuário encontrado' });
      }
      const usuarioId = usuarios[0].id;
      await UsuarioService.delete(usuarioId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // Manter getAll para administradores no futuro
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarios = await UsuarioService.getAll();
      // Omitir senhas de todos os usuários
      const usuariosSemSenha = usuarios.map(usuario => {
        const usuarioData = usuario.get ? usuario.get({ plain: true }) : usuario;
        const { senha, ...usuarioSemSenha } = usuarioData;
        return usuarioSemSenha;
      });
      res.status(200).json(usuariosSemSenha);
    } catch (error) {
      next(error);
    }
  }

  // GET /usuarios/:id
  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const usuario = await UsuarioService.getById(id);
      if (!usuario) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
      }
      // Omitir a senha do retorno
      const usuarioData = usuario.get ? usuario.get({ plain: true }) : usuario;
      const { senha, ...usuarioSemSenha } = usuarioData;
      res.json(usuarioSemSenha);
    } catch (error) {
      next(error);
    }
  }
}
