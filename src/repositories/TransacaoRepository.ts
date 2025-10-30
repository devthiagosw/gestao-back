import TransacaoModel, { TransacaoAttributes } from '../models/TransacaoModel';
import TagModel from '../models/TagModel';
import sequelize from '../database';

// Omit para o DTO de criação, que pode receber nomes de tags em vez de objetos Tag
type CreateTransacaoDto = Omit<TransacaoAttributes, 'id' | 'tags'> & {
  tags?: string[]; // Recebe um array de nomes de tags
};

export class TransacaoRepository {
  static async findAll(usuarioId: string): Promise<TransacaoAttributes[]> {
    const transacoes = await TransacaoModel.findAll({
      where: { usuarioId },
      include: [{ model: TagModel, as: 'tags', through: { attributes: [] } }], // Inclui as tags associadas
    });
    return transacoes.map(t => t.get({ plain: true }));
  }

  static async findById(id: string, usuarioId: string): Promise<TransacaoAttributes | null> {
    const transacao = await TransacaoModel.findOne({
      where: { id, usuarioId },
      include: [{ model: TagModel, as: 'tags', through: { attributes: [] } }],
    });
    return transacao ? transacao.get({ plain: true }) : null;
  }

  static async create(dto: CreateTransacaoDto): Promise<TransacaoAttributes> {
    const t = await sequelize.transaction();
    try {
      const { tags, ...transacaoData } = dto;
      const novaTransacao = await TransacaoModel.create(transacaoData as any, { transaction: t });

      if (tags && tags.length > 0) {
        const tagInstances = await Promise.all(
          tags.map(nome => TagModel.findOrCreate({ where: { nome }, transaction: t }))
        );
        await (novaTransacao as any).setTags(tagInstances.map(t => t[0]), { transaction: t });
      }

      await t.commit();
      
      const transacaoCriada = await this.findById(novaTransacao.id, novaTransacao.usuarioId);
      if (!transacaoCriada) {
        throw new Error('Falha ao buscar transação recém-criada.');
      }
      return transacaoCriada;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  static async update(id: string, usuarioId: string, dto: Partial<CreateTransacaoDto>): Promise<TransacaoAttributes | null> {
    const t = await sequelize.transaction();
    try {
      const transacao = await TransacaoModel.findOne({ where: { id, usuarioId }, transaction: t });
      if (!transacao) {
        await t.rollback();
        return null;
      }

      const { tags, ...transacaoData } = dto;
      await transacao.update(transacaoData, { transaction: t });

      if (tags) {
        const tagInstances = await Promise.all(
          tags.map(nome => TagModel.findOrCreate({ where: { nome }, transaction: t }))
        );
        await (transacao as any).setTags(tagInstances.map(t => t[0]), { transaction: t });
      }

      await t.commit();
      
      const transacaoAtualizada = await this.findById(id, usuarioId);
      if (!transacaoAtualizada) {
        throw new Error('Falha ao buscar transação recém-atualizada.');
      }
      return transacaoAtualizada;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  static async delete(id: string, usuarioId: string): Promise<boolean> {
    const deletedRows = await TransacaoModel.destroy({ where: { id, usuarioId } });
    return deletedRows > 0;
  }
}
