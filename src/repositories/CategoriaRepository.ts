import CategoriaModel, { CategoriaAttributes } from '../models/CategoriaModel';

export class CategoriaRepository {
  static async findAll(usuarioId: string): Promise<CategoriaAttributes[]> {
    const categorias = await CategoriaModel.findAll({ where: { usuarioId } });
    return categorias.map(c => c.get({ plain: true }));
  }

  static async findById(id: string, usuarioId: string): Promise<CategoriaAttributes | null> {
    const categoria = await CategoriaModel.findOne({ where: { id, usuarioId } });
    return categoria ? categoria.get({ plain: true }) : null;
  }

  static async create(categoria: Omit<CategoriaAttributes, 'id'>): Promise<CategoriaAttributes> {
    const novaCategoria = await CategoriaModel.create(categoria as any);
    return novaCategoria.get({ plain: true });
  }

  static async update(id: string, usuarioId: string, categoria: Partial<CategoriaAttributes>): Promise<CategoriaAttributes | null> {
    const [updatedRows] = await CategoriaModel.update(categoria, { where: { id, usuarioId } });
    if (updatedRows === 0) {
      return null;
    }
    return this.findById(id, usuarioId);
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const deletedRows = await CategoriaModel.destroy({ where: { id, usuarioId } });
    return deletedRows > 0;
  }
}
