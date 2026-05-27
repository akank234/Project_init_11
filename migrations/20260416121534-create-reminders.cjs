"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("reminders", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },

      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      subTitle: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      reminderType: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      time: {
        type: Sequelize.DATE,
        allowNull: true,
      },

      interval: {
        type: Sequelize.INTEGER,
        allowNull: true,
        validate: { min: 1000 },
      },

      lastExecutedAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },

      createdBy: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      updatedBy: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      deletedBy: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      deletedAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("reminders");
  },
};
