import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../database';

export interface TagAttributes {
  id: string;
  nome: string;
}

interface TagCreationAttributes extends Optional<TagAttributes, 'id'> {}

class Tag extends Model<TagAttributes, TagCreationAttributes> implements TagAttributes {
  public id!: string;
  public nome!: string;

  public readonly criadoEm!: Date;
  public readonly atualizadoEm!: Date;
}

Tag.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
  },
}, {
  sequelize,
  tableName: 'tags',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

export default Tag;
