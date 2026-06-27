// ============================================================
// Configuración de la Base de Datos — MongoDB con Mongoose
// Conexión a MongoDB Atlas (base de datos no relacional)
// ============================================================
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      family: 4, // Forzar IPv4 para evitar problemas de DNS
    });
    console.log(`✅ MongoDB conectado: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
