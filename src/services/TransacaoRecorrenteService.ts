import { TransacaoRecorrenteRepository } from '../repositories/TransacaoRecorrenteRepository';
import { TransacaoRecorrenteAttributes } from '../models/TransacaoRecorrenteModel';
import { NotFoundError } from '../errors/ApiError';

type CreateTransacaoRecorrenteDto = Omit<TransacaoRecorrenteAttributes, 'id' | 'usuarioId'>;
type UpdateTransacaoRecorrenteDto = Partial<CreateTransacaoRecorrenteDto>;

export class TransacaoRecorrenteService {
  static async getAll(usuarioId: string): Promise<TransacaoRecorrenteAttributes[]> {
    return TransacaoRecorrenteRepository.findAll(usuarioId);
  }

  static async getById(id: string, usuarioId: string): Promise<TransacaoRecorrenteAttributes> {
    const transacao = await TransacaoRecorrenteRepository.findById(id, usuarioId);
    if (!transacao) {
      throw new NotFoundError('Transação recorrente não encontrada');
    }
    return transacao;
  }

  static async create(dto: CreateTransacaoRecorrenteDto, usuarioId: string): Promise<TransacaoRecorrenteAttributes> {
    const data: Omit<TransacaoRecorrenteAttributes, 'id'> = {
      ...dto,
      usuarioId,
    };
    return TransacaoRecorrenteRepository.create(data);
  }

  static async update(id: string, dto: UpdateTransacaoRecorrenteDto, usuarioId: string): Promise<TransacaoRecorrenteAttributes> {
    const transacaoExistente = await TransacaoRecorrenteRepository.findById(id, usuarioId);
    if (!transacaoExistente) {
      throw new NotFoundError('Transação recorrente não encontrada');
    }
    
    const transacaoAtualizada = await TransacaoRecorrenteRepository.update(id, usuarioId, dto);
    if (!transacaoAtualizada) {
      throw new NotFoundError('Transação recorrente não encontrada ao tentar atualizar.');
    }
    return transacaoAtualizada;
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const transacaoExistente = await TransacaoRecorrenteRepository.findById(id, usuarioId);
    if (!transacaoExistente) {
      throw new NotFoundError('Transação recorrente não encontrada');
    }

    return TransacaoRecorrenteRepository.delete(id, usuarioId);
  }
}
