"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeColumn("todos", "loggedHour");
    await queryInterface.removeColumn("todos", "loggedDateTime");
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addColumn("todos", "loggedHour", {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn("todos", "loggedDateTime", {
      type: Sequelize.DATE,
      allowNull: true,
    });
  },
};
