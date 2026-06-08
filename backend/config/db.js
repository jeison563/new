require("dotenv").config();
const { Pool } = require("pg");

// Crear conexión usando variables del .env
const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
});

// Opcional: probar conexión al iniciar
pool.connect()
    .then(() => {
        console.log("✅ Conectado a PostgreSQL correctamente");
    })
    .catch((err) => {
        console.error("❌ Error de conexión a PostgreSQL:", err.message);
    });

// Capturar errores en tiempo de ejecución
pool.on('error', (err) => {
    console.error('❌ Error inesperado en la conexión de PostgreSQL', err);
});

module.exports = pool;
