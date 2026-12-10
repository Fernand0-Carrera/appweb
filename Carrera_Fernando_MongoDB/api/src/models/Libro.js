import mongoose from 'mongoose';

const libroSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true, trim: true },
  titulo: { type: String, required: true, trim: true },
  autorCodigo: { type: String, required: true, trim: true },
  categoria: { type: String, required: true, trim: true },
  anio: {
    type: Number,
    required: true,
    min: 1000,
    max: 2100,
    validate: {
      validator: Number.isInteger,
      message: 'El año debe ser entero'
    }
  },
  ejemplares: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: Number.isInteger,
      message: 'Los ejemplares deben ser enteros'
    }
  },
  disponibles: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: Number.isInteger,
      message: 'Los disponibles deben ser enteros'
    }
  },
  etiquetas: { type: [String], default: [] }
}, { collection: 'libros', versionKey: false, autoIndex: false });

export default mongoose.model('Libro', libroSchema);
