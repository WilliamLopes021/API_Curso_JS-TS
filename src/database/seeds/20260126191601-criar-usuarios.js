"use strict";

const bcrypt = require("bcryptjs");

/*
  Gerado pelo comando: npx sequelize seed:generate --name criar-usuarios
  Executado no banco pelo comando: npx sequelize db:seed:all
*/
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Posso criar quantos, depende de quantos objetos eu colocar na array
    await queryInterface.bulkInsert(
      "users",
      [
        {
          nome: "Rafael Jon",
          email: "Rafael@gmail.com",
          password_hash: await bcrypt.hash("242345", 8),
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down() {},
};
