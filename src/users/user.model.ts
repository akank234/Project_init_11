import { Model, DataTypes, type Optional } from "sequelize";
import { sequelize } from "../config/db-connection.ts";
import { type IUser } from "../users/users.types.ts";
import type { Roles } from "../roles/roles.types.ts";
import type { AuthProvider } from "../auth/auth.types.ts";

interface UserCreationAttributes extends Optional<IUser, "id"> {}

export class UserModel
  extends Model<IUser, UserCreationAttributes>
  implements IUser
{
  declare id: string;
  declare name: string;
  declare email: string;
  declare password: string | null;
  declare role: Roles;
  declare provider: AuthProvider;
  declare createdBy: string;
  declare updatedBy: string;
  declare deletedBy: string;
  declare isVerified: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;
}
UserModel.init(
  {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    password: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    role: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    provider: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    isVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    createdBy: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    updatedBy: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    deletedBy: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    freezeTableName: true,
    timestamps: true,
    paranoid: true,
  },
);
