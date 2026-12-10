// 02_inserciones.js
// Puntos 1, 2 y 3: Inserta 10 libros, 5 autores y 5 préstamos en biblioteca_epn.

const bd = db.getSiblingDB('biblioteca_epn');

// Limpiar colecciones antes de insertar para evitar duplicados al re-ejecutar
bd.libros.deleteMany({});
bd.autores.deleteMany({});
bd.prestamos.deleteMany({});

// 1. Insertar 5 autores
bd.autores.insertMany([
  { codigo: 'A001', nombre: 'Robert C. Martin', nacionalidad: 'Estadounidense' },
  { codigo: 'A002', nombre: 'Andrew Hunt', nacionalidad: 'Estadounidense' },
  { codigo: 'A003', nombre: 'Marijn Haverbeke', nacionalidad: 'Neerlandés' },
  { codigo: 'A004', nombre: 'Kyle Simpson', nacionalidad: 'Estadounidense' },
  { codigo: 'A005', nombre: 'Martin Kleppmann', nacionalidad: 'Alemán' }
]);

// 2. Insertar 10 libros (5 de Programación, 7 publicados después de 2015, 9 con disponibles > 0)
bd.libros.insertMany([
  {
    codigo: 'L001',
    titulo: 'Clean Code',
    autorCodigo: 'A001',
    categoria: 'Programación',
    anio: 2008,
    ejemplares: 10,
    disponibles: 7,
    etiquetas: ['software', 'programacion', 'buenas-practicas']
  },
  {
    codigo: 'L002',
    titulo: 'The Pragmatic Programmer',
    autorCodigo: 'A002',
    categoria: 'Programación',
    anio: 2019,
    ejemplares: 8,
    disponibles: 5,
    etiquetas: ['software', 'programacion']
  },
  {
    codigo: 'L003',
    titulo: 'Eloquent JavaScript',
    autorCodigo: 'A003',
    categoria: 'Programación',
    anio: 2024,
    ejemplares: 12,
    disponibles: 9,
    etiquetas: ['javascript', 'web', 'programacion']
  },
  {
    codigo: 'L004',
    titulo: 'Clean Architecture',
    autorCodigo: 'A001',
    categoria: 'Programación',
    anio: 2017,
    ejemplares: 6,
    disponibles: 4,
    etiquetas: ['arquitectura', 'software', 'programacion']
  },
  {
    codigo: 'L005',
    titulo: "You Don't Know JS Yet",
    autorCodigo: 'A004',
    categoria: 'Programación',
    anio: 2020,
    ejemplares: 9,
    disponibles: 0,
    etiquetas: ['javascript', 'programacion']
  },
  {
    codigo: 'L006',
    titulo: 'Designing Data-Intensive Applications',
    autorCodigo: 'A005',
    categoria: 'Bases de Datos',
    anio: 2017,
    ejemplares: 7,
    disponibles: 5,
    etiquetas: ['datos', 'arquitectura', 'distribuidos']
  },
  {
    codigo: 'L007',
    titulo: 'MongoDB: The Definitive Guide',
    autorCodigo: 'A005',
    categoria: 'Bases de Datos',
    anio: 2019,
    ejemplares: 5,
    disponibles: 3,
    etiquetas: ['mongodb', 'nosql', 'datos']
  },
  {
    codigo: 'L008',
    titulo: 'Redes de Computadoras',
    autorCodigo: 'A002',
    categoria: 'Redes',
    anio: 2012,
    ejemplares: 6,
    disponibles: 4,
    etiquetas: ['redes', 'protocolos']
  },
  {
    codigo: 'L009',
    titulo: 'Sistemas Operativos Modernos',
    autorCodigo: 'A003',
    categoria: 'Sistemas',
    anio: 2015,
    ejemplares: 4,
    disponibles: 2,
    etiquetas: ['sistemas', 'procesos']
  },
  {
    codigo: 'L010',
    titulo: 'Refactoring',
    autorCodigo: 'A004',
    categoria: 'Ingeniería de Software',
    anio: 2018,
    ejemplares: 8,
    disponibles: 6,
    etiquetas: ['software', 'calidad']
  }
]);

// 3. Insertar 5 préstamos
bd.prestamos.insertMany([
  {
    codigo: 'PRE001',
    libroCodigo: 'L001',
    estudiante: 'Estudiante 001',
    fechaPrestamo: new Date('2026-01-10T10:00:00Z'),
    estado: 'activo'
  },
  {
    codigo: 'PRE002',
    libroCodigo: 'L002',
    estudiante: 'Estudiante 002',
    fechaPrestamo: new Date('2026-01-12T14:30:00Z'),
    estado: 'activo'
  },
  {
    codigo: 'PRE003',
    libroCodigo: 'L005',
    estudiante: 'Estudiante 003',
    fechaPrestamo: new Date('2026-01-15T09:15:00Z'),
    estado: 'activo'
  },
  {
    codigo: 'PRE004',
    libroCodigo: 'L006',
    estudiante: 'Estudiante 004',
    fechaPrestamo: new Date('2026-01-18T16:00:00Z'),
    estado: 'devuelto'
  },
  {
    codigo: 'PRE005',
    libroCodigo: 'L010',
    estudiante: 'Estudiante 005',
    fechaPrestamo: new Date('2026-01-20T11:45:00Z'),
    estado: 'activo'
  }
]);

print('Libros insertados:', bd.libros.countDocuments({}));
print('Autores insertados:', bd.autores.countDocuments({}));
print('Préstamos insertados:', bd.prestamos.countDocuments({}));
