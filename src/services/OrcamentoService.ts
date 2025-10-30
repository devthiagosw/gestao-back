import { OrcamentoRepository } from '../repositories/OrcamentoRepository';
import { OrcamentoAttributes } from '../models/OrcamentoModel';
import { NotFoundError } from '../errors/ApiError';

type CreateOrcamentoDto = Omit<OrcamentoAttributes, 'id' | 'usuarioId'>;
type UpdateOrcamentoDto = Partial<CreateOrcamentoDto>;

export class OrcamentoService {
  static async getAll(usuarioId: string): Promise<OrcamentoAttributes[]> {
    return OrcamentoRepository.findAll(usuarioId);
  }

  static async getById(id: string, usuarioId: string): Promise<OrcamentoAttributes> {
    const orcamento = await OrcamentoRepository.findById(id, usuarioId);
    if (!orcamento) {
      throw new NotFoundError('Orçamento não encontrado');
    }
    return orcamento;
  }

  static async create(dto: CreateOrcamentoDto, usuarioId: string): Promise<OrcamentoAttributes> {
    const data: Omit<OrcamentoAttributes, 'id'> = {
      ...dto,
      usuarioId,
    };
    return OrcamentoRepository.create(data);
  }

  static async update(id: string, dto: UpdateOrcamentoDto, usuarioId: string): Promise<OrcamentoAttributes> {
    const orcamentoExistente = await OrcamentoRepository.findById(id, usuarioId);
    if (!orcamentoExistente) {
      throw new NotFoundError('Orçamento não encontrado');
    }
    
    const orcamentoAtualizado = await OrcamentoRepository.update(id, usuarioId, dto);
    if (!orcamentoAtualizado) {
        throw new NotFoundError('Orçamento não encontrado ao tentar atualizar.');
    }
    return orcamentoAtualizado;
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const orcamentoExistente = await OrcamentoRepository.findById(id, usuarioId);
    if (!orcamentoExistente) {
      throw new NotFoundError('Orçamento não encontrado');
    }

    return OrcamentoRepository.delete(id, usuarioId);
  }
}
