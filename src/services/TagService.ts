import { TagRepository } from '../repositories/TagRepository';
import { TagAttributes } from '../models/TagModel';
import { NotFoundError } from '../errors/ApiError';

type CreateTagDto = Omit<TagAttributes, 'id'>;
type UpdateTagDto = Partial<CreateTagDto>;

export class TagService {
  static async getAll(): Promise<TagAttributes[]> {
    return TagRepository.findAll();
  }

  static async getById(id: string): Promise<TagAttributes> {
    const tag = await TagRepository.findById(id);
    if (!tag) {
      throw new NotFoundError('Tag não encontrada');
    }
    return tag;
  }

  static async create(dto: CreateTagDto): Promise<TagAttributes> {
    const [tag] = await TagRepository.findOrCreate(dto.nome);
    return tag;
  }

  static async update(id: string, dto: UpdateTagDto): Promise<TagAttributes> {
    const tagExistente = await TagRepository.findById(id);
    if (!tagExistente) {
      throw new NotFoundError('Tag não encontrada');
    }
    
    // Evita atualizar se o nome não for fornecido
    if (!dto.nome) {
      return tagExistente;
    }

    const tagAtualizada = await TagRepository.update(id, dto.nome);
    if (!tagAtualizada) {
      throw new NotFoundError('Tag não encontrada ao tentar atualizar.');
    }
    return tagAtualizada;
  }

  static async delete(id: string): Promise<boolean> {
    const tagExistente = await TagRepository.findById(id);
    if (!tagExistente) {
      throw new NotFoundError('Tag não encontrada');
    }

    return TagRepository.delete(id);
  }
}
