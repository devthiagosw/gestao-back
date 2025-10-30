import TransacaoRecorrenteModel, { TransacaoRecorrenteAttributes } from '../models/TransacaoRecorrenteModel';

export class TransacaoRecorrenteRepository {
  static async findAll(usuarioId: string): Promise<TransacaoRecorrenteAttributes[]> {
    const transacoes = await TransacaoRecorrenteModel.findAll({ where: { usuarioId } });
    return transacoes.map(t => t.get({ plain: true }));
  }

  static async findById(id: string, usuarioId: string): Promise<TransacaoRecorrenteAttributes | null> {
    const transacao = await TransacaoRecorrenteModel.findOne({ where: { id, usuarioId } });
    return transacao ? transacao.get({ plain: true }) : null;
  }

  static async create(transacao: Omit<TransacaoRecorrenteAttributes, 'id'>): Promise<TransacaoRecorrenteAttributes> {
    const novaTransacao = await TransacaoRecorrenteModel.create(transacao as any);
    return novaTransacao.get({ plain: true });
  }

  static async update(id: string, usuarioId: string, transacao: Partial<TransacaoRecorrenteAttributes>): Promise<TransacaoRecorrenteAttributes | null> {
    const [updatedRows] = await TransacaoRecorrenteModel.update(transacao, { where: { id, usuarioId } });
    if (updatedRows === 0) {
      return null;
    }
    return this.findById(id, usuarioId);
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const deletedRows = await TransacaoRecorrenteModel.destroy({ where: { id, usuarioId } });
    return deletedRows > 0;
  }
}
