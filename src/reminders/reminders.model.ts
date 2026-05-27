import {
  Model,
  DataTypes,
  type InferAttributes,
  type InferCreationAttributes,
  type CreationOptional,
} from "sequelize";
import { sequelize } from "../config/db-connection.ts";
import { ReminderTypes } from "../reminders/reminders.types.ts";

export class ReminderModel extends Model<
  InferAttributes<ReminderModel>,
  InferCreationAttributes<ReminderModel>
> {
  declare id: CreationOptional<string>;
  declare title: string;
  declare reminderType: ReminderTypes;
  declare subTitle: string | null;
  declare time: Date | null;
  declare interval: number | null;
  declare lastExecutedAt: Date | null;
  declare userId: string;

  declare createdBy: string;
  declare updatedBy: string | null;
  declare deletedBy: string | null;

  declare readonly createdAt: CreationOptional<Date>;
  declare readonly updatedAt: CreationOptional<Date>;
  declare readonly deletedAt: CreationOptional<Date>;
}

ReminderModel.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    reminderType: {
      type: DataTypes.ENUM(ReminderTypes.fixed, ReminderTypes.interval),
      allowNull: false,
    },

    subTitle: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    time: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    interval: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: { min: 1 },
    },

    lastExecutedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    userId: {
      type: DataTypes.UUID,
      allowNull: false,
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

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Reminder",
    tableName: "reminders",
    timestamps: true,
    paranoid: true,
  },
);
