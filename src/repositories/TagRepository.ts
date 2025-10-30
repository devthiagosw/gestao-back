import TagModel, { TagAttributes } from '../models/TagModel';

export class TagRepository {
  static async findAll(): Promise<TagAttributes[]> {
    const tags = await TagModel.findAll();
    return tags.map(t => t.get({ plain: true }));
  }

  static async findById(id: string): Promise<TagAttributes | null> {
    const tag = await TagModel.findByPk(id);
    return tag ? tag.get({ plain: true }) : null;
  }

  static async findOrCreate(nome: string): Promise<[TagAttributes, boolean]> {
    const [tag, created] = await TagModel.findOrCreate({
      where: { nome },
      defaults: { nome },
    });
    return [tag.get({ plain: true }), created];
  }

  static async update(id: string, nome: string): Promise<TagAttributes | null> {
    const [updatedRows] = await TagModel.update({ nome }, { where: { id } });
    if (updatedRows === 0) {
      return null;
    }
    return this.findById(id);
  }

  static async delete(id: string): Promise<boolean> {
    const deletedRows = await TagModel.destroy({ where: { id } });
    return deletedRows > 0;
  }
}
