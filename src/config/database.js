// ============================================================
// Configuración de la Base de Datos — MongoDB con Mongoose
// Conexión a MongoDB (Local o Atlas)
// ============================================================
const mongoose = require('mongoose');

// URIs de conexión
const LOCAL_MONGODB_URI = 'mongodb://127.0.0.1:27017/taskflow';
const ATLAS_MONGODB_URI = 'mongodb://dsolanoc17_db_user:TecsuP%402@ac-kkudalf-shard-00-00.xxtj6se.mongodb.net:27017,ac-kkudalf-shard-00-01.xxtj6se.mongodb.net:27017,ac-kkudalf-shard-00-02.xxtj6se.mongodb.net:27017/taskflow?ssl=true&replicaSet=atlas-kg495z-shard-0&authSource=admin';

const connectDB = async () => {
  // 1. Si existe URI definida en variables de entorno, priorizarla
  if (process.env.MONGODB_URI) {
    try {
      const conn = await mongoose.connect(process.env.MONGODB_URI, { family: 4 });
      console.log(`✅ MongoDB conectado (env): ${conn.connection.host}`);
      return;
    } catch (error) {
      console.error(`❌ Error al conectar con MONGODB_URI de .env: ${error.message}`);
    }
  }

  // 2. Si no hay .env o falló, intentar conectar al MongoDB Local del docente
  try {
    console.log('🔌 Intentando conectar a MongoDB local (127.0.0.1:27017)...');
    const conn = await mongoose.connect(LOCAL_MONGODB_URI, {
      serverSelectionTimeoutMS: 2500, // Tiempo límite de espera de 2.5 segundos
      family: 4,
    });
    console.log(`✅ MongoDB conectado localmente: ${conn.connection.host}`);
  } catch (error) {
    // 3. Si no hay MongoDB local corriendo, usar el Atlas en la nube como respaldo
    console.log('⚠️ MongoDB local no disponible. Conectando a MongoDB Atlas de respaldo en la nube...');
    try {
      const conn = await mongoose.connect(ATLAS_MONGODB_URI, { family: 4 });
      console.log(`✅ MongoDB conectado (Atlas Respaldo): ${conn.connection.host}`);
    } catch (atlasError) {
      console.error('❌ Error crítico: No se pudo conectar a ninguna base de datos.', atlasError.message);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
