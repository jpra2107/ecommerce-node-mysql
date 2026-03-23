import mysql from "mysql2/promise";

// Configuración directa de conexión a MySQL
const pool = mysql.createPool({
  host: "localhost",        // Servidor de la BD
  user: "root",             // Usuario de MySQL
  password: "",// Coloca aquí tu contraseña
  database: "ecommercedb2",    // Nombre de la base de datos
  port: 3307                // Puerto por defecto de MySQL
});

export default pool;
