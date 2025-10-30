import ContaModel, { ContaAttributes } from '../models/ContaModel';

export class ContaRepository {
  static async findAll(usuarioId: string): Promise<ContaAttributes[]> {
    const contas = await ContaModel.findAll({ where: { usuarioId } });
    return contas.map(c => c.get({ plain: true }));
  }

  static async findById(id: string, usuarioId: string): Promise<ContaAttributes | null> {
    const conta = await ContaModel.findOne({ where: { id, usuarioId } });
    return conta ? conta.get({ plain: true }) : null;
  }

  static async create(conta: Omit<ContaAttributes, 'id'>): Promise<ContaAttributes> {
    const novaConta = await ContaModel.create(conta as any);
    return novaConta.get({ plain: true });
  }

  static async update(id: string, usuarioId: string, conta: Partial<ContaAttributes>): Promise<ContaAttributes | null> {
    const [updatedRows] = await ContaModel.update(conta, { where: { id, usuarioId } });
    if (updatedRows === 0) {
      return null;
    }
    return this.findById(id, usuarioId);
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const deletedRows = await ContaModel.destroy({ where: { id, usuarioId } });
    return deletedRows > 0;
  }
}
