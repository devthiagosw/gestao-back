import { Request, Response, NextFunction } from 'express';
import { NotificacaoService } from '../services/NotificacaoService';

export class NotificacaoController {
  // ID fixo temporário para desenvolvimento
  private static readonly TEMP_USER_ID = '3fd153a2-13dd-4e22-adc7-2814535a5d5c';

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = NotificacaoController.TEMP_USER_ID;
      const notificacoes = await NotificacaoService.getAll(usuarioId);
      res.json(notificacoes);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = NotificacaoController.TEMP_USER_ID;
      const id = req.params.id;
      const notificacao = await NotificacaoService.getById(id, usuarioId);
      res.json(notificacao);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = NotificacaoController.TEMP_USER_ID;
      const novaNotificacao = await NotificacaoService.create(req.body, usuarioId);
      res.status(201).json(novaNotificacao);
    } catch (error) {
      next(error);
    }
  }

  static async markAsRead(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = NotificacaoController.TEMP_USER_ID;
      const id = req.params.id;
      const notificacaoAtualizada = await NotificacaoService.markAsRead(id, usuarioId);
      res.json(notificacaoAtualizada);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = NotificacaoController.TEMP_USER_ID;
      const id = req.params.id;
      await NotificacaoService.delete(id, usuarioId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
