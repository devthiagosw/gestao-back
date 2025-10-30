import { NotificacaoRepository } from '../repositories/NotificacaoRepository';
import { NotificacaoAttributes } from '../models/NotificacaoModel';
import { NotFoundError } from '../errors/ApiError';

type CreateNotificacaoDto = Omit<NotificacaoAttributes, 'id' | 'usuarioId' | 'dataEnvio' | 'lida'>;

export class NotificacaoService {
  static async getAll(usuarioId: string): Promise<NotificacaoAttributes[]> {
    return NotificacaoRepository.findAll(usuarioId);
  }

  static async getById(id: string, usuarioId: string): Promise<NotificacaoAttributes> {
    const notificacao = await NotificacaoRepository.findById(id, usuarioId);
    if (!notificacao) {
      throw new NotFoundError('Notificação não encontrada');
    }
    return notificacao;
  }

  static async create(dto: CreateNotificacaoDto, usuarioId: string): Promise<NotificacaoAttributes> {
    const data: Omit<NotificacaoAttributes, 'id' | 'dataEnvio' | 'lida'> = {
      ...dto,
      usuarioId,
    };
    return NotificacaoRepository.create(data);
  }

  static async markAsRead(id: string, usuarioId: string): Promise<NotificacaoAttributes> {
    const notificacaoExistente = await NotificacaoRepository.findById(id, usuarioId);
    if (!notificacaoExistente) {
      throw new NotFoundError('Notificação não encontrada');
    }
    
    const notificacaoAtualizada = await NotificacaoRepository.markAsRead(id, usuarioId);
    if (!notificacaoAtualizada) {
      throw new NotFoundError('Notificação não encontrada ao tentar atualizar.');
    }
    return notificacaoAtualizada;
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const notificacaoExistente = await NotificacaoRepository.findById(id, usuarioId);
    if (!notificacaoExistente) {
      throw new NotFoundError('Notificação não encontrada');
    }

    return NotificacaoRepository.delete(id, usuarioId);
  }
}
