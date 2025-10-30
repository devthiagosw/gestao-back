import { MetaRepository } from '../repositories/MetaRepository';
import { MetaAttributes } from '../models/MetaModel';
import { NotFoundError } from '../errors/ApiError';

type CreateMetaDto = Omit<MetaAttributes, 'id' | 'usuarioId' | 'valorAtual'>;
type UpdateMetaDto = Partial<Omit<MetaAttributes, 'id' | 'usuarioId'>>;

export class MetaService {
  static async getAll(usuarioId: string): Promise<MetaAttributes[]> {
    return MetaRepository.findAll(usuarioId);
  }

  static async getById(id: string, usuarioId: string): Promise<MetaAttributes> {
    const meta = await MetaRepository.findById(id, usuarioId);
    if (!meta) {
      throw new NotFoundError('Meta não encontrada');
    }
    return meta;
  }

  static async create(dto: CreateMetaDto, usuarioId: string): Promise<MetaAttributes> {
    const data: Omit<MetaAttributes, 'id' | 'valorAtual'> = {
      ...dto,
      usuarioId,
    };
    return MetaRepository.create(data);
  }

  static async update(id: string, dto: UpdateMetaDto, usuarioId: string): Promise<MetaAttributes> {
    const metaExistente = await MetaRepository.findById(id, usuarioId);
    if (!metaExistente) {
      throw new NotFoundError('Meta não encontrada');
    }
    
    const metaAtualizada = await MetaRepository.update(id, usuarioId, dto);
    if (!metaAtualizada) {
      throw new NotFoundError('Meta não encontrada ao tentar atualizar.');
    }
    return metaAtualizada;
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const metaExistente = await MetaRepository.findById(id, usuarioId);
    if (!metaExistente) {
      throw new NotFoundError('Meta não encontrada');
    }

    return MetaRepository.delete(id, usuarioId);
  }
}
