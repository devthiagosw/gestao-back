import { Request, Response, NextFunction } from 'express';
import { TransacaoService } from '../services/TransacaoService';

export class TransacaoController {
  // ID fixo temporário para desenvolvimento
  private static readonly TEMP_USER_ID = '3fd153a2-13dd-4e22-adc7-2814535a5d5c';

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoController.TEMP_USER_ID;
      const transacoes = await TransacaoService.getAll(usuarioId);
      res.json(transacoes);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoController.TEMP_USER_ID;
      const id = req.params.id;
      const transacao = await TransacaoService.getById(id, usuarioId);
      res.json(transacao);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoController.TEMP_USER_ID;
      const novaTransacao = await TransacaoService.create(req.body, usuarioId);
      res.status(201).json(novaTransacao);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoController.TEMP_USER_ID;
      const id = req.params.id;
      const transacaoAtualizada = await TransacaoService.update(id, req.body, usuarioId);
      res.json(transacaoAtualizada);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoController.TEMP_USER_ID;
      const id = req.params.id;
      await TransacaoService.delete(id, usuarioId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
