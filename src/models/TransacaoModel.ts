import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../database';
import Usuario from './UsuarioModel';
import Conta from './ContaModel';
import Categoria from './CategoriaModel';
import Tag from './TagModel';
import TransacaoRecorrente from './TransacaoRecorrenteModel';
import { TipoTransacao } from '../enums/TipoTransacao';

// Atributos da tabela de junção
interface TransacaoTagAttributes {
  transacaoId: string;
  tagId: string;
}

export interface TransacaoAttributes {
  id: string;
  usuarioId: string;
  contaId: string;
  categoriaId: string;
  transacaoRecorrenteId?: string;
  dataTransacao: Date;
  tipo: TipoTransacao;
  descricao: string;
  valor: number;
  formaPagamento?: string;
  parcelaAtual?: number;
  tags?: Tag[];
}

interface TransacaoCreationAttributes extends Optional<TransacaoAttributes, 'id'> {}

class Transacao extends Model<TransacaoAttributes, TransacaoCreationAttributes> implements TransacaoAttributes {
  public id!: string;
  public usuarioId!: string;
  public contaId!: string;
  public categoriaId!: string;
  public transacaoRecorrenteId?: string;
  public dataTransacao!: Date;
  public tipo!: TipoTransacao;
  public descricao!: string;
  public valor!: number;
  public formaPagamento?: string;
  public parcelaAtual?: number;

  public readonly tags?: Tag[];
  public readonly criadoEm!: Date;
  public readonly atualizadoEm!: Date;
}

// Modelo da tabela de junção
const TransacaoTag = sequelize.define<Model<TransacaoTagAttributes>>('transacoes_tags', {
  transacaoId: {
    type: DataTypes.UUID,
    references: { model: 'transacoes', key: 'id' },
    primaryKey: true,
  },
  tagId: {
    type: DataTypes.UUID,
    references: { model: 'tags', key: 'id' },
    primaryKey: true,
  },
}, { timestamps: false });


Transacao.init({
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
  transacaoRecorrenteId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: { model: TransacaoRecorrente, key: 'id' },
  },
  dataTransacao: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  tipo: {
    type: DataTypes.ENUM(...Object.values(TipoTransacao)),
    allowNull: false,
  },
  descricao: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  valor: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  formaPagamento: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  parcelaAtual: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
}, {
  sequelize,
  tableName: 'transacoes',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

// Relacionamentos
Transacao.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Transacao.belongsTo(Conta, { foreignKey: 'contaId', as: 'conta' });
Transacao.belongsTo(Categoria, { foreignKey: 'categoriaId', as: 'categoria' });
Transacao.belongsTo(TransacaoRecorrente, { foreignKey: 'transacaoRecorrenteId', as: 'transacaoRecorrente' });

// Relacionamento Many-to-Many
Transacao.belongsToMany(Tag, { through: TransacaoTag, foreignKey: 'transacaoId', as: 'tags' });
Tag.belongsToMany(Transacao, { through: TransacaoTag, foreignKey: 'tagId', as: 'transacoes' });


export default Transacao;
