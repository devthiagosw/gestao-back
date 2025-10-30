import { Request, Response, NextFunction } from 'express';
import { CategoriaService } from '../services/CategoriaService';

export class CategoriaController {
  // ID fixo temporário para desenvolvimento
  private static readonly TEMP_USER_ID = '3fd153a2-13dd-4e22-adc7-2814535a5d5c';

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = CategoriaController.TEMP_USER_ID;
      const categorias = await CategoriaService.getAll(usuarioId);
      res.json(categorias);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = CategoriaController.TEMP_USER_ID;
      const id = req.params.id;
      const categoria = await CategoriaService.getById(id, usuarioId);
      res.json(categoria);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = CategoriaController.TEMP_USER_ID;
      const novaCategoria = await CategoriaService.create(req.body, usuarioId);
      res.status(201).json(novaCategoria);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = CategoriaController.TEMP_USER_ID;
      const id = req.params.id;
      const categoriaAtualizada = await CategoriaService.update(id, req.body, usuarioId);
      res.json(categoriaAtualizada);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const usuarioId = CategoriaController.TEMP_USER_ID;
      const id = req.params.id;
      await CategoriaService.delete(id, usuarioId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
