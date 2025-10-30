import { ContaRepository } from '../repositories/ContaRepository';
import { ContaAttributes } from '../models/ContaModel';
import { NotFoundError } from '../errors/ApiError';

type CreateContaDto = Omit<ContaAttributes, 'id' | 'usuarioId'>;
type UpdateContaDto = Partial<CreateContaDto>;

export class ContaService {
  static async getAll(usuarioId: string): Promise<ContaAttributes[]> {
    return ContaRepository.findAll(usuarioId);
  }

  static async getById(id: string, usuarioId: string): Promise<ContaAttributes> {
    const conta = await ContaRepository.findById(id, usuarioId);
    if (!conta) {
      throw new NotFoundError('Conta não encontrada');
    }
    return conta;
  }

  static async create(dto: CreateContaDto, usuarioId: string): Promise<ContaAttributes> {
    const data: Omit<ContaAttributes, 'id'> = {
      ...dto,
      usuarioId,
    };
    return ContaRepository.create(data);
  }

  static async update(id: string, dto: UpdateContaDto, usuarioId: string): Promise<ContaAttributes> {
    const contaExistente = await ContaRepository.findById(id, usuarioId);
    if (!contaExistente) {
      throw new NotFoundError('Conta não encontrada');
    }
    
    const contaAtualizada = await ContaRepository.update(id, usuarioId, dto);
    if (!contaAtualizada) {
      // This case should ideally not happen if the findById check passes,
      // but it handles the possibility of a race condition or other issue.
      throw new NotFoundError('Conta não encontrada ao tentar atualizar.');
    }
    return contaAtualizada;
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const contaExistente = await ContaRepository.findById(id, usuarioId);
    if (!contaExistente) {
      throw new NotFoundError('Conta não encontrada');
    }

    return ContaRepository.delete(id, usuarioId);
  }
}
