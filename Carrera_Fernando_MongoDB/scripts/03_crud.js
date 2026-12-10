// 03_crud.js
// Puntos 7 y 8: Operaciones CRUD, actualización de ejemplares y registro de préstamo con ajuste de disponibilidad.

const bd = db.getSiblingDB('biblioteca_epn');

print('=== 1. Punto 7: Actualizar cantidad de ejemplares de L002 (+2 ejemplares y +2 disponibles) ===');
// Restaurar valores base de L002 para que este script sea repetible incluso ejecutado por separado
bd.libros.updateOne(
  { codigo: 'L002' },
  { $set: { ejemplares: 8, disponibles: 5 } }
);
print('Antes:', JSON.stringify(bd.libros.findOne({ codigo: 'L002' }, { _id: 0, codigo: 1, titulo: 1, ejemplares: 1, disponibles: 1 })));
bd.libros.updateOne(
  { codigo: 'L002' },
  { $inc: { ejemplares: 2, disponibles: 2 } }
);
print('Después:', JSON.stringify(bd.libros.findOne({ codigo: 'L002' }, { _id: 0, codigo: 1, titulo: 1, ejemplares: 1, disponibles: 1 })));

print('\n=== 2. Punto 8: Registrar préstamo PRE006 (L003) y ajustar disponibilidad ===');
// Si ya existe PRE006 de una ejecución previa, se limpia antes de registrar
const previo = bd.prestamos.deleteOne({ codigo: 'PRE006' });
if (previo.deletedCount === 1) {
  bd.libros.updateOne({ codigo: 'L003' }, { $inc: { disponibles: 1 } });
}

const ajuste = bd.libros.updateOne(
  { codigo: 'L003', disponibles: { $gt: 0 } },
  { $inc: { disponibles: -1 } }
);

if (ajuste.modifiedCount === 1) {
  bd.prestamos.insertOne({
    codigo: 'PRE006',
    libroCodigo: 'L003',
    estudiante: 'Estudiante 006',
    fechaPrestamo: new Date(),
    estado: 'activo'
  });
  print('Préstamo PRE006 registrado correctamente.');
} else {
  print('No hay ejemplares disponibles de L003 para prestar.');
}
print('Estado actual de L003:', JSON.stringify(bd.libros.findOne({ codigo: 'L003' }, { _id: 0, codigo: 1, titulo: 1, ejemplares: 1, disponibles: 1 })));
print('Préstamo creado:', JSON.stringify(bd.prestamos.findOne({ codigo: 'PRE006' }, { _id: 0 })));

print('\n=== 3. Prueba de inserción y eliminación de documento temporal (CRUD completo) ===');
bd.libros.insertOne({
  codigo: 'LTMP',
  titulo: 'Libro temporal de prueba',
  autorCodigo: 'A001',
  categoria: 'Pruebas',
  anio: 2025,
  ejemplares: 1,
  disponibles: 1,
  etiquetas: ['temporal']
});
print('Temporal encontrado:', JSON.stringify(bd.libros.findOne({ codigo: 'LTMP' }, { _id: 0, codigo: 1, titulo: 1 })));
const borrado = bd.libros.deleteOne({ codigo: 'LTMP' });
print('Documentos temporales eliminados:', borrado.deletedCount);
print('Total de libros vigentes:', bd.libros.countDocuments({}));
