import { Request, Response, NextFunction } from 'express';
import { TagService } from '../services/TagService';

export class TagController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const tags = await TagService.getAll();
      res.json(tags);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const tag = await TagService.getById(id);
      res.json(tag);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const novaTag = await TagService.create(req.body);
      res.status(201).json(novaTag);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const tagAtualizada = await TagService.update(id, req.body);
      res.json(tagAtualizada);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      await TagService.delete(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
