module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("users", [
      {
        id: Sequelize.literal("gen_random_uuid()"),
        name: "Admin",
        email: "admin@example.com",
        password: "hashed-password", // hash in real apps
        role: "admin",
        provider: "local",
        createdBy: "system",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", {
      email: "admin@example.com",
    });
  },
};
