import NotificacaoModel, { NotificacaoAttributes } from '../models/NotificacaoModel';

export class NotificacaoRepository {
  static async findAll(usuarioId: string): Promise<NotificacaoAttributes[]> {
    const notificacoes = await NotificacaoModel.findAll({ where: { usuarioId } });
    return notificacoes.map(n => n.get({ plain: true }));
  }

  static async findById(id: string, usuarioId: string): Promise<NotificacaoAttributes | null> {
    const notificacao = await NotificacaoModel.findOne({ where: { id, usuarioId } });
    return notificacao ? notificacao.get({ plain: true }) : null;
  }

  static async create(notificacao: Omit<NotificacaoAttributes, 'id' | 'dataEnvio' | 'lida'>): Promise<NotificacaoAttributes> {
    const novaNotificacao = await NotificacaoModel.create(notificacao as any);
    return novaNotificacao.get({ plain: true });
  }

  static async markAsRead(id: string, usuarioId: string): Promise<NotificacaoAttributes | null> {
    const [updatedRows] = await NotificacaoModel.update({ lida: true }, { where: { id, usuarioId } });
    if (updatedRows === 0) {
      return null;
    }
    return this.findById(id, usuarioId);
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const deletedRows = await NotificacaoModel.destroy({ where: { id, usuarioId } });
    return deletedRows > 0;
  }
}
