import MetaModel, { MetaAttributes } from '../models/MetaModel';

export class MetaRepository {
  static async findAll(usuarioId: string): Promise<MetaAttributes[]> {
    const metas = await MetaModel.findAll({ where: { usuarioId } });
    return metas.map(m => m.get({ plain: true }));
  }

  static async findById(id: string, usuarioId: string): Promise<MetaAttributes | null> {
    const meta = await MetaModel.findOne({ where: { id, usuarioId } });
    return meta ? meta.get({ plain: true }) : null;
  }

  static async create(meta: Omit<MetaAttributes, 'id' | 'valorAtual'>): Promise<MetaAttributes> {
    const novaMeta = await MetaModel.create(meta as any);
    return novaMeta.get({ plain: true });
  }

  static async update(id: string, usuarioId: string, meta: Partial<MetaAttributes>): Promise<MetaAttributes | null> {
    const [updatedRows] = await MetaModel.update(meta, { where: { id, usuarioId } });
    if (updatedRows === 0) {
      return null;
    }
    return this.findById(id, usuarioId);
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const deletedRows = await MetaModel.destroy({ where: { id, usuarioId } });
    return deletedRows > 0;
  }
}
