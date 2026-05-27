"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.addIndex(
      "todos",
      ["createdBy", "status", "createdAt"],
      {
        name: "idx_todos_createdby_status_createdat",
        using: "BTREE",
      },
    );
    await queryInterface.addIndex("todos", ["dueDate"], {
      name: "idx_todos_duedate",
      using: "BTREE",
    });
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.removeIndex(
      "todos",
      "idx_todos_createdby_status_createdat",
    );
    await queryInterface.removeIndex("todos", "idx_todos_duedate");
  },
};
