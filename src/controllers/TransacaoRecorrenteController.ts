import { Request, Response, NextFunction } from 'express';
import { TransacaoRecorrenteService } from '../services/TransacaoRecorrenteService';

export class TransacaoRecorrenteController {
  // ID fixo temporário para desenvolvimento
  private static readonly TEMP_USER_ID = '3fd153a2-13dd-4e22-adc7-2814535a5d5c';

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoRecorrenteController.TEMP_USER_ID;
      const transacoes = await TransacaoRecorrenteService.getAll(usuarioId);
      res.json(transacoes);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoRecorrenteController.TEMP_USER_ID;
      const id = req.params.id;
      const transacao = await TransacaoRecorrenteService.getById(id, usuarioId);
      res.json(transacao);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoRecorrenteController.TEMP_USER_ID;
      const novaTransacao = await TransacaoRecorrenteService.create(req.body, usuarioId);
      res.status(201).json(novaTransacao);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoRecorrenteController.TEMP_USER_ID;
      const id = req.params.id;
      const transacaoAtualizada = await TransacaoRecorrenteService.update(id, req.body, usuarioId);
      res.json(transacaoAtualizada);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = TransacaoRecorrenteController.TEMP_USER_ID;
      const id = req.params.id;
      await TransacaoRecorrenteService.delete(id, usuarioId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
