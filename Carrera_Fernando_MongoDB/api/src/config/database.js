import mongoose from 'mongoose';

export async function conectarDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB conectado correctamente a biblioteca_epn');
  } catch (error) {
    console.error('Error de conexión:', error.message);
    process.exit(1);
  }
}
