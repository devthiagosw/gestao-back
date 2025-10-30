import { Request, Response, NextFunction } from 'express';
import { MetaService } from '../services/MetaService';

export class MetaController {
  // ID fixo temporário para desenvolvimento
  private static readonly TEMP_USER_ID = '3fd153a2-13dd-4e22-adc7-2814535a5d5c';

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = MetaController.TEMP_USER_ID;
      const metas = await MetaService.getAll(usuarioId);
      res.json(metas);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = MetaController.TEMP_USER_ID;
      const id = req.params.id;
      const meta = await MetaService.getById(id, usuarioId);
      res.json(meta);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = MetaController.TEMP_USER_ID;
      const novaMeta = await MetaService.create(req.body, usuarioId);
      res.status(201).json(novaMeta);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = MetaController.TEMP_USER_ID;
      const id = req.params.id;
      const metaAtualizada = await MetaService.update(id, req.body, usuarioId);
      res.json(metaAtualizada);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = MetaController.TEMP_USER_ID;
      const id = req.params.id;
      await MetaService.delete(id, usuarioId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // Nova rota para buscar metas em andamento
  static async getMetasEmAndamento(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = req.params.usuarioId || MetaController.TEMP_USER_ID;
      const metas = await MetaService.getAll(usuarioId);
      // Filtrar apenas metas em andamento (status EM_ANDAMENTO)
      const metasEmAndamento = metas.filter(meta => meta.status === 'EM_ANDAMENTO');
      res.json(metasEmAndamento);
    } catch (error) {
      next(error);
    }
  }
}
