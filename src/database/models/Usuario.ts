import { Model, DataTypes } from 'sequelize';
import sequelize from '..';
import { Role } from '../../enums/Role';

class Usuario extends Model {
  public id!: string;
  public nome!: string;
  public email!: string;
  public senha!: string;
  public role!: Role;
  public readonly criadoEm!: Date;
  public readonly atualizadoEm!: Date;
}

Usuario.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  senha: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM(...Object.values(Role)),
    allowNull: false,
    defaultValue: Role.USER,
  },
  criadoEm: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  atualizadoEm: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  }
}, {
  sequelize,
  tableName: 'usuarios',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

export default Usuario;
