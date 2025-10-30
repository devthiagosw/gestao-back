import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../database';
import Usuario from './UsuarioModel';
import { TipoNotificacao } from '../enums/TipoNotificacao';

export interface NotificacaoAttributes {
  id: string;
  usuarioId: string;
  titulo: string;
  mensagem: string;
  tipo: TipoNotificacao;
  dataEnvio: Date;
  lida: boolean;
}

interface NotificacaoCreationAttributes extends Optional<NotificacaoAttributes, 'id' | 'dataEnvio' | 'lida'> {}

class Notificacao extends Model<NotificacaoAttributes, NotificacaoCreationAttributes> implements NotificacaoAttributes {
  public id!: string;
  public usuarioId!: string;
  public titulo!: string;
  public mensagem!: string;
  public tipo!: TipoNotificacao;
  public dataEnvio!: Date;
  public lida!: boolean;

  public readonly criadoEm!: Date;
  public readonly atualizadoEm!: Date;
}

Notificacao.init({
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
  titulo: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  mensagem: {
    type: DataTypes.STRING(500),
    allowNull: false,
  },
  tipo: {
    type: DataTypes.ENUM(...Object.values(TipoNotificacao)),
    allowNull: false,
  },
  dataEnvio: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  lida: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  sequelize,
  tableName: 'notificacoes',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

Notificacao.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

export default Notificacao;
