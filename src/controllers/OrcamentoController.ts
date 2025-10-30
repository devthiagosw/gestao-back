import { Request, Response, NextFunction } from 'express';
import { OrcamentoService } from '../services/OrcamentoService';

export class OrcamentoController {
  // ID fixo temporário para desenvolvimento
  private static readonly TEMP_USER_ID = '3fd153a2-13dd-4e22-adc7-2814535a5d5c';

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = OrcamentoController.TEMP_USER_ID;
      const orcamentos = await OrcamentoService.getAll(usuarioId);
      res.json(orcamentos);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = OrcamentoController.TEMP_USER_ID;
      const id = req.params.id;
      const orcamento = await OrcamentoService.getById(id, usuarioId);
      res.json(orcamento);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = OrcamentoController.TEMP_USER_ID;
      const novoOrcamento = await OrcamentoService.create(req.body, usuarioId);
      res.status(201).json(novoOrcamento);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = OrcamentoController.TEMP_USER_ID;
      const id = req.params.id;
      const orcamentoAtualizado = await OrcamentoService.update(id, req.body, usuarioId);
      res.json(orcamentoAtualizado);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = OrcamentoController.TEMP_USER_ID;
      const id = req.params.id;
      await OrcamentoService.delete(id, usuarioId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
