import { Request, Response, NextFunction } from 'express';
import { ContaService } from '../services/ContaService';

export class ContaController {
  // ID fixo temporário para desenvolvimento
  private static readonly TEMP_USER_ID = '3fd153a2-13dd-4e22-adc7-2814535a5d5c';

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = ContaController.TEMP_USER_ID;
      const contas = await ContaService.getAll(usuarioId);
      res.json(contas);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = ContaController.TEMP_USER_ID;
      const id = req.params.id;
      const conta = await ContaService.getById(id, usuarioId);
      res.json(conta);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = ContaController.TEMP_USER_ID;
      const novaConta = await ContaService.create(req.body, usuarioId);
      res.status(201).json(novaConta);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = ContaController.TEMP_USER_ID;
      const id = req.params.id;
      const contaAtualizada = await ContaService.update(id, req.body, usuarioId);
      res.json(contaAtualizada);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = ContaController.TEMP_USER_ID;
      const id = req.params.id;
      await ContaService.delete(id, usuarioId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
