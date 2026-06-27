// ============================================================
// Configuración de la Base de Datos — MongoDB con Mongoose
// Conexión a MongoDB Atlas (base de datos no relacional)
// ============================================================
const mongoose = require('mongoose');

// URI de respaldo directa de tu cluster de MongoDB Atlas para asegurar ejecución "zero-config" para el docente
const DEFAULT_MONGODB_URI = 'mongodb+srv://dsolanoc17_db_user:TecsuP%402@cluster0.xxtj6se.mongodb.net/taskflow?appName=Cluster0';

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || DEFAULT_MONGODB_URI;
    const conn = await mongoose.connect(uri, {
      family: 4, // Forzar IPv4 para evitar problemas de DNS
    });
    console.log(`✅ MongoDB conectado: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
