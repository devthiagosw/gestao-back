import { TransacaoRepository } from '../repositories/TransacaoRepository';
import { TransacaoAttributes } from '../models/TransacaoModel';
import { NotFoundError } from '../errors/ApiError';

type CreateTransacaoDto = Omit<TransacaoAttributes, 'id' | 'usuarioId' | 'tags'> & {
  tags?: string[];
};
type UpdateTransacaoDto = Partial<CreateTransacaoDto>;

export class TransacaoService {
  static async getAll(usuarioId: string): Promise<TransacaoAttributes[]> {
    return TransacaoRepository.findAll(usuarioId);
  }

  static async getById(id: string, usuarioId: string): Promise<TransacaoAttributes> {
    const transacao = await TransacaoRepository.findById(id, usuarioId);
    if (!transacao) {
      throw new NotFoundError('Transação não encontrada');
    }
    return transacao;
  }

  static async create(dto: CreateTransacaoDto, usuarioId: string): Promise<TransacaoAttributes> {
    const data = {
      ...dto,
      usuarioId,
    };
    return TransacaoRepository.create(data);
  }

  static async update(id: string, dto: UpdateTransacaoDto, usuarioId: string): Promise<TransacaoAttributes> {
    const transacaoExistente = await TransacaoRepository.findById(id, usuarioId);
    if (!transacaoExistente) {
      throw new NotFoundError('Transação não encontrada');
    }
    
    const transacaoAtualizada = await TransacaoRepository.update(id, usuarioId, dto);
    if (!transacaoAtualizada) {
      throw new NotFoundError('Transação não encontrada ao tentar atualizar.');
    }
    return transacaoAtualizada;
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const transacaoExistente = await TransacaoRepository.findById(id, usuarioId);
    if (!transacaoExistente) {
      throw new NotFoundError('Transação não encontrada');
    }

    return TransacaoRepository.delete(id, usuarioId);
  }
}
