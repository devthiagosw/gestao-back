import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../database';
import { Role } from '../enums/Role';

export interface UsuarioAttributes {
  id: string;
  nome: string;
  email: string;
  senha: string;
  role: Role;
}

interface UsuarioCreationAttributes extends Optional<UsuarioAttributes, 'id' | 'role'> {}

class Usuario extends Model<UsuarioAttributes, UsuarioCreationAttributes> implements UsuarioAttributes {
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
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
  },
  senha: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM(...Object.values(Role)),
    defaultValue: Role.USER,
    allowNull: false,
  },
}, {
  sequelize,
  tableName: 'usuarios',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

export default Usuario;
