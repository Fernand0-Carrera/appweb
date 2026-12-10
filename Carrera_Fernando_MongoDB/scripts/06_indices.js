// 06_indices.js
// Puntos 12, 13 y 14: Índice único sobre código, comparación con explain() y validación JSON Schema en MongoDB.

const bd = db.getSiblingDB('biblioteca_epn');

// Eliminar índice previo (si existe) para demostrar la comparación antes/después
try {
  bd.libros.dropIndex('idx_libro_codigo_unico');
} catch (_) {
  // No existía todavía
}

print('=== Punto 13 (Antes): Plan de ejecución SIN índice (COLLSCAN) ===');
const sinIndice = bd.libros.find({ codigo: 'L006' }).explain('executionStats');
printjson({
  stage: sinIndice.queryPlanner.winningPlan.stage,
  nReturned: sinIndice.executionStats.nReturned,
  totalDocsExamined: sinIndice.executionStats.totalDocsExamined,
  totalKeysExamined: sinIndice.executionStats.totalKeysExamined,
  executionTimeMillis: sinIndice.executionStats.executionTimeMillis
});

print('\n=== Punto 12: Crear índices únicos sobre código ===');
bd.libros.createIndex({ codigo: 1 }, { unique: true, name: 'idx_libro_codigo_unico' });
bd.libros.createIndex({ categoria: 1, anio: -1 }, { name: 'idx_libro_categoria_anio' });
bd.autores.createIndex({ codigo: 1 }, { unique: true, name: 'idx_autor_codigo_unico' });
bd.prestamos.createIndex({ codigo: 1 }, { unique: true, name: 'idx_prestamo_codigo_unico' });
printjson(bd.libros.getIndexes());

print('\n=== Punto 13 (Después): Plan de ejecución CON índice único (IXSCAN) ===');
const conIndice = bd.libros.find({ codigo: 'L006' })
  .hint('idx_libro_codigo_unico')
  .explain('executionStats');
printjson({
  stage: conIndice.queryPlanner.winningPlan.inputStage
    ? conIndice.queryPlanner.winningPlan.inputStage.stage
    : conIndice.queryPlanner.winningPlan.stage,
  nReturned: conIndice.executionStats.nReturned,
  totalDocsExamined: conIndice.executionStats.totalDocsExamined,
  totalKeysExamined: conIndice.executionStats.totalKeysExamined,
  executionTimeMillis: conIndice.executionStats.executionTimeMillis
});

print('\n=== Punto 14: Validación JSON Schema directamente en MongoDB ===');
const resLibros = bd.runCommand({
  collMod: 'libros',
  validator: {
    $and: [
      {
        $jsonSchema: {
          bsonType: 'object',
          required: ['codigo', 'titulo', 'autorCodigo', 'categoria', 'anio', 'ejemplares', 'disponibles'],
          properties: {
            codigo: { bsonType: 'string', minLength: 1 },
            titulo: { bsonType: 'string', minLength: 1 },
            autorCodigo: { bsonType: 'string', minLength: 1 },
            categoria: { bsonType: 'string', minLength: 1 },
            anio: { bsonType: ['int', 'long'], minimum: 1000, maximum: 2100 },
            ejemplares: { bsonType: ['int', 'long'], minimum: 0 },
            disponibles: { bsonType: ['int', 'long'], minimum: 0 },
            etiquetas: { bsonType: 'array', items: { bsonType: 'string' } }
          }
        }
      },
      { $expr: { $lte: ['$disponibles', '$ejemplares'] } }
    ]
  },
  validationLevel: 'strict',
  validationAction: 'error'
});

const resAutores = bd.runCommand({
  collMod: 'autores',
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['codigo', 'nombre', 'nacionalidad'],
      properties: {
        codigo: { bsonType: 'string', minLength: 1 },
        nombre: { bsonType: 'string', minLength: 1 },
        nacionalidad: { bsonType: 'string', minLength: 1 }
      }
    }
  },
  validationLevel: 'strict',
  validationAction: 'error'
});

const resPrestamos = bd.runCommand({
  collMod: 'prestamos',
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['codigo', 'libroCodigo', 'estudiante', 'fechaPrestamo', 'estado'],
      properties: {
        codigo: { bsonType: 'string', minLength: 1 },
        libroCodigo: { bsonType: 'string', minLength: 1 },
        estudiante: { bsonType: 'string', minLength: 1 },
        fechaPrestamo: { bsonType: 'date' },
        estado: { enum: ['activo', 'devuelto'] }
      }
    }
  },
  validationLevel: 'strict',
  validationAction: 'error'
});

print('Validación aplicada -> libros:', resLibros.ok, '| autores:', resAutores.ok, '| prestamos:', resPrestamos.ok);

print('\n=== Pruebas de restricciones (duplicado y validación) ===');
function probarRechazo(descripcion, doc) {
  try {
    bd.libros.insertOne(doc);
    print('ERROR (no rechazó):', descripcion);
  } catch (e) {
    print('OK rechazado ->', descripcion, '| código:', e.code, '|', e.message.split('\n')[0]);
  }
}

probarRechazo('Código duplicado L001 (esperado 11000)', {
  codigo: 'L001',
  titulo: 'Duplicado',
  autorCodigo: 'A001',
  categoria: 'Programación',
  anio: 2020,
  ejemplares: 5,
  disponibles: 5
});

probarRechazo('disponibles supera a ejemplares (esperado 121)', {
  codigo: 'LERR1',
  titulo: 'Inválido por disponibles',
  autorCodigo: 'A001',
  categoria: 'Programación',
  anio: 2020,
  ejemplares: 3,
  disponibles: 10
});

probarRechazo('Ejemplares negativos (esperado 121)', {
  codigo: 'LERR2',
  titulo: 'Inválido por negativos',
  autorCodigo: 'A001',
  categoria: 'Programación',
  anio: 2020,
  ejemplares: -2,
  disponibles: 0
});
