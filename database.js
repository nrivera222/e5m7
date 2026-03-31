// database.js - Configuración de Sequelize
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'postgres',
        logging: false,           // Desactiva logs de SQL (puedes poner true para debug)
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);

// Probar la conexión
async function probarConexion() {
    try {
        await sequelize.authenticate();
        console.log('✅ Conexión a PostgreSQL exitosa con Sequelize');
    } catch (error) {
        console.error('❌ No se pudo conectar a la base de datos:', error.message);
    }
}

probarConexion();

module.exports = sequelize;