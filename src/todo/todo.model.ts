import type { ITodo } from "../todo/todo.types.ts";
import { Model, DataTypes, type Optional } from "sequelize";
import { sequelize } from "../config/db-connection.ts";

interface TodoCreationAttributes extends Optional<ITodo, "id"> {}

export class TodoModel
  extends Model<ITodo, TodoCreationAttributes>
  implements ITodo
{
  public id!: string;
  public title!: string;
  public category?: "health" | "work" | "other";
  public priority?: "major" | "minor" | "medium";
  public subtitle?: string;
  public status?: "todo" | "ongoing" | "cancelled" | "pause" | "done";
  public dueDate?: Date;

  public createdBy!: string;
  public updatedBy!: string;
  public deletedBy!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;
}
TodoModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    subtitle: {
      type: DataTypes.STRING,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    priority: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    createdBy: {
      type: DataTypes.UUID,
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
    modelName: "Todo",
    tableName: "todos",
    freezeTableName: true,
    timestamps: true,
    paranoid: true,
  },
);
