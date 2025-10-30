import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../database';
import Usuario from './UsuarioModel';
import Conta from './ContaModel';
import Categoria from './CategoriaModel';
import { Periodicidade } from '../enums/Periodicidade';
import { TipoTransacao } from '../enums/TipoTransacao';

export interface TransacaoRecorrenteAttributes {
  id: string;
  usuarioId: string;
  contaId: string;
  categoriaId: string;
  valor: number;
  tipo: TipoTransacao;
  descricao?: string;
  periodicidade: Periodicidade;
  dataInicial: Date;
  dataFinal?: Date;
  totalParcelas?: number;
  proximaExecucao?: Date;
  despesaFixa: boolean;
}

interface TransacaoRecorrenteCreationAttributes extends Optional<TransacaoRecorrenteAttributes, 'id'> {}

class TransacaoRecorrente extends Model<TransacaoRecorrenteAttributes, TransacaoRecorrenteCreationAttributes> implements TransacaoRecorrenteAttributes {
  public id!: string;
  public usuarioId!: string;
  public contaId!: string;
  public categoriaId!: string;
  public valor!: number;
  public tipo!: TipoTransacao;
  public descricao?: string;
  public periodicidade!: Periodicidade;
  public dataInicial!: Date;
  public dataFinal?: Date;
  public totalParcelas?: number;
  public proximaExecucao?: Date;
  public despesaFixa!: boolean;

  public readonly criadoEm!: Date;
  public readonly atualizadoEm!: Date;
}

TransacaoRecorrente.init({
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
  contaId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: Conta, key: 'id' },
  },
  categoriaId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: Categoria, key: 'id' },
  },
  valor: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  tipo: {
    type: DataTypes.ENUM(...Object.values(TipoTransacao)),
    allowNull: false,
  },
  descricao: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  periodicidade: {
    type: DataTypes.ENUM(...Object.values(Periodicidade)),
    allowNull: false,
  },
  dataInicial: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  dataFinal: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  totalParcelas: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  proximaExecucao: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  despesaFixa: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  sequelize,
  tableName: 'transacoes_recorrentes',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

TransacaoRecorrente.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
TransacaoRecorrente.belongsTo(Conta, { foreignKey: 'contaId', as: 'conta' });
TransacaoRecorrente.belongsTo(Categoria, { foreignKey: 'categoriaId', as: 'categoria' });

export default TransacaoRecorrente;
