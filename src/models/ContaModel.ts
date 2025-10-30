import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../database';
import Usuario from './UsuarioModel';
import { TipoConta } from '../enums/TipoConta';
import { StatusConta } from '../enums/StatusConta';

export interface ContaAttributes {
  id: string;
  usuarioId: string;
  nomeConta: string;
  tipoConta: TipoConta;
  saldoInicial: number;
  status: StatusConta;
}

interface ContaCreationAttributes extends Optional<ContaAttributes, 'id'> {}

class Conta extends Model<ContaAttributes, ContaCreationAttributes> implements ContaAttributes {
  public id!: string;
  public usuarioId!: string;
  public nomeConta!: string;
  public tipoConta!: TipoConta;
  public saldoInicial!: number;
  public status!: StatusConta;

  public readonly criadoEm!: Date;
  public readonly atualizadoEm!: Date;
}

Conta.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  usuarioId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Usuario,
      key: 'id',
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  },
  nomeConta: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  tipoConta: {
    type: DataTypes.ENUM(...Object.values(TipoConta)),
    allowNull: false,
  },
  saldoInicial: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM(...Object.values(StatusConta)),
    allowNull: false,
  },
}, {
  sequelize,
  tableName: 'contas',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

Conta.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Usuario.hasMany(Conta, { foreignKey: 'usuarioId', as: 'contas' });

export default Conta;
