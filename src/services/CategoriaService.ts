import { CategoriaRepository } from '../repositories/CategoriaRepository';
import { CategoriaAttributes } from '../models/CategoriaModel';
import { NotFoundError } from '../errors/ApiError';

type CreateCategoriaDto = Omit<CategoriaAttributes, 'id' | 'usuarioId'>;
type UpdateCategoriaDto = Partial<CreateCategoriaDto>;

export class CategoriaService {
  static async getAll(usuarioId: string): Promise<CategoriaAttributes[]> {
    return CategoriaRepository.findAll(usuarioId);
  }

  static async getById(id: string, usuarioId: string): Promise<CategoriaAttributes> {
    const categoria = await CategoriaRepository.findById(id, usuarioId);
    if (!categoria) {
      throw new NotFoundError('Categoria não encontrada');
    }
    return categoria;
  }

  static async create(dto: CreateCategoriaDto, usuarioId: string): Promise<CategoriaAttributes> {
    const data: Omit<CategoriaAttributes, 'id'> = {
      ...dto,
      usuarioId,
    };
    return CategoriaRepository.create(data);
  }

  static async update(id: string, dto: UpdateCategoriaDto, usuarioId: string): Promise<CategoriaAttributes> {
    const categoriaExistente = await CategoriaRepository.findById(id, usuarioId);
    if (!categoriaExistente) {
      throw new NotFoundError('Categoria não encontrada');
    }
    
    await CategoriaRepository.update(id, usuarioId, dto);

    return this.getById(id, usuarioId);
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const categoriaExistente = await CategoriaRepository.findById(id, usuarioId);
    if (!categoriaExistente) {
      throw new NotFoundError('Categoria não encontrada');
    }

    return CategoriaRepository.delete(id, usuarioId);
  }
}
