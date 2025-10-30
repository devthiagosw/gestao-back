import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../database';
import Usuario from './UsuarioModel';
import Categoria from './CategoriaModel';
import { Periodicidade } from '../enums/Periodicidade';

export interface OrcamentoAttributes {
  id: string;
  usuarioId: string;
  categoriaId: string;
  periodo: Periodicidade;
  valorLimite: number;
}

interface OrcamentoCreationAttributes extends Optional<OrcamentoAttributes, 'id'> {}

class Orcamento extends Model<OrcamentoAttributes, OrcamentoCreationAttributes> implements OrcamentoAttributes {
  public id!: string;
  public usuarioId!: string;
  public categoriaId!: string;
  public periodo!: Periodicidade;
  public valorLimite!: number;

  public readonly criadoEm!: Date;
  public readonly atualizadoEm!: Date;
}

Orcamento.init({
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
  categoriaId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: Categoria, key: 'id' },
  },
  periodo: {
    type: DataTypes.ENUM(...Object.values(Periodicidade)),
    allowNull: false,
  },
  valorLimite: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
}, {
  sequelize,
  tableName: 'orcamentos',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

Orcamento.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Orcamento.belongsTo(Categoria, { foreignKey: 'categoriaId', as: 'categoria' });

export default Orcamento;
