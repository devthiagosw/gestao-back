import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../database';
import { TipoCategoria } from '../enums/TipoCategoria';
import Usuario from './UsuarioModel';

export interface CategoriaAttributes {
  id: string;
  usuarioId: string;
  nomeCategoria: string;
  tipo: TipoCategoria;
  icone?: string;
}

interface CategoriaCreationAttributes extends Optional<CategoriaAttributes, 'id'> {}

class Categoria extends Model<CategoriaAttributes, CategoriaCreationAttributes> implements CategoriaAttributes {
  public id!: string;
  public usuarioId!: string;
  public nomeCategoria!: string;
  public tipo!: TipoCategoria;
  public icone?: string;

  public readonly criadoEm!: Date;
  public readonly atualizadoEm!: Date;
}

Categoria.init({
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
  nomeCategoria: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  tipo: {
    type: DataTypes.ENUM(...Object.values(TipoCategoria)),
    allowNull: false,
  },
  icone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  sequelize,
  tableName: 'categorias',
  timestamps: true,
  createdAt: 'criadoEm',
  updatedAt: 'atualizadoEm',
});

Categoria.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Usuario.hasMany(Categoria, { foreignKey: 'usuarioId', as: 'categorias' });

export default Categoria;
