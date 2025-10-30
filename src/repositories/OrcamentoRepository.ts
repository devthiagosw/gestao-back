import OrcamentoModel, { OrcamentoAttributes } from '../models/OrcamentoModel';

export class OrcamentoRepository {
  static async findAll(usuarioId: string): Promise<OrcamentoAttributes[]> {
    const orcamentos = await OrcamentoModel.findAll({ where: { usuarioId } });
    return orcamentos.map(o => o.get({ plain: true }));
  }

  static async findById(id: string, usuarioId: string): Promise<OrcamentoAttributes | null> {
    const orcamento = await OrcamentoModel.findOne({ where: { id, usuarioId } });
    return orcamento ? orcamento.get({ plain: true }) : null;
  }

  static async create(orcamento: Omit<OrcamentoAttributes, 'id'>): Promise<OrcamentoAttributes> {
    const novoOrcamento = await OrcamentoModel.create(orcamento as any);
    return novoOrcamento.get({ plain: true });
  }

  static async update(id: string, usuarioId: string, orcamento: Partial<OrcamentoAttributes>): Promise<OrcamentoAttributes | null> {
    const [updatedRows] = await OrcamentoModel.update(orcamento, { where: { id, usuarioId } });
    if (updatedRows === 0) {
      return null;
    }
    return this.findById(id, usuarioId);
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const deletedRows = await OrcamentoModel.destroy({ where: { id, usuarioId } });
    return deletedRows > 0;
  }
}
