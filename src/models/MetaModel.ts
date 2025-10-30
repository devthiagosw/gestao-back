import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../database';
import Usuario from './UsuarioModel';
import { StatusMeta } from '../enums/StatusMeta';

export interface MetaAttributes {
  id: string;
  usuarioId: string;
  descricao: string;
  valorObjetivo: number;
  valorAtual: number;
  dataInicio?: Date;
  dataTermino?: Date;
  status: StatusMeta;
}

interface MetaCreationAttributes extends Optional<MetaAttributes, 'id' | 'valorAtual'> {}

class Meta extends Model<MetaAttributes, MetaCreationAttributes> implements MetaAttributes {
  public id!: string;
  public usuarioId!: string;
  public descricao!: string;
  public valorObjetivo!: number;
  public valorAtual!: number;
  public dataInicio?: Date;
  public dataTermino?: Date;
  public status!: StatusMeta;

  public readonly criadoEm!: Date;
  public readonly atualizadoEm!: Date;
}

Meta.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  usuarioId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: Usuario, key: 'id' },
  },
  descricao: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  valorObjetivo: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  valorAtual: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.0,
  },
  dataInicio: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  dataTermino: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM(...Object.values(StatusMeta)),
    allowNull: false,
  },
}, {
  sequelize,
  tableName: 'metas',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

Meta.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Usuario.hasMany(Meta, { foreignKey: 'usuarioId', as: 'metas' });

export default Meta;
