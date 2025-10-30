import Usuario from '../database/models/Usuario';

export class UsuarioRepository {
  static async findAll(): Promise<Usuario[]> {
    return Usuario.findAll();
  }

  static async findById(id: string): Promise<Usuario | null> {
    return Usuario.findByPk(id);
  }

  static async findByEmail(email: string): Promise<Usuario | null> {
    const usuario = await Usuario.findOne({ where: { email } });
    if (!usuario) {
      return null;
    }
    // Retorna os dados como objeto plano para garantir acesso aos valores
    return usuario.get({ plain: true }) as any;
  }

  static async create(data: Partial<Usuario>): Promise<Usuario> {
    return Usuario.create(data);
  }

  static async update(id: string, data: Partial<Usuario>): Promise<Usuario | null> {
    const [updatedRows] = await Usuario.update(data, { where: { id } });
    if (updatedRows === 0) {
      return null;
    }
    return Usuario.findByPk(id);
  }

  static async delete(id: string): Promise<boolean> {
    const deletedRows = await Usuario.destroy({ where: { id } });
    return deletedRows > 0;
  }
}
