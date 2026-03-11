const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('crud_productos', 'postgres', 'postgres', {
  host: 'localhost',
  dialect: 'postgres',
  logging: false,
});

const conectarDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión a la base de datos exitosa");
  } catch (error) {
    console.error("Error al conectar a la base de datos:", error);
  }
};

conectarDB();

module.exports = sequelize;