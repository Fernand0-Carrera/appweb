// 01_creacion.js
// Crea la base de datos biblioteca_epn y las colecciones libros, autores y prestamos.

const bd = db.getSiblingDB('biblioteca_epn');

// Reinicia la base para garantizar ejecuciones limpias y repetibles
bd.dropDatabase();

bd.createCollection('libros');
bd.createCollection('autores');
bd.createCollection('prestamos');

print('Base de datos seleccionada:', bd.getName());
print('Colecciones creadas:', bd.getCollectionNames().join(', '));
