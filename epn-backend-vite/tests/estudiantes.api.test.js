import { beforeEach, describe, it, expect } from 'vitest';
import request from 'supertest';
import { crearApp } from '../src/app.js';

const base = '/api/estudiantes';
const datos = { nombre: 'Ana Pérez', email: 'ana@ejemplo.edu', carrera: 'Computación' };

let app;

beforeEach(() => {
  app = crearApp();
});

async function registrar() {
  return (await request(app).post(base).send(datos).expect(201)).body;
}

describe('API REST de estudiantes', () => {
  it('GET /salud responde OK', async () => {
    await request(app).get('/salud').expect(200, { estado: 'OK' });
  });

  it('GET devuelve lista vacía', async () => {
    await request(app).get(base).expect(200, []);
  });

  it('POST crea un estudiante y devuelve Location', async () => {
    const res = await request(app).post(base).send(datos).expect(201);
    expect(res.headers.location).toBe(`${base}/1`);
    expect(res.body).toMatchObject(datos);
    expect(res.body.id).toBe(1);
  });

  it('POST inválido responde 400', async () => {
    await request(app)
      .post(base)
      .send({ nombre: 'A', email: 'incorrecto', carrera: '' })
      .expect(400, { error: 'Nombre: mínimo 3 caracteres' });
  });

  it('POST con email duplicado responde 409', async () => {
    await registrar();
    await request(app).post(base).send(datos).expect(409, {
      error: 'Email ya registrado',
    });
    const lista = await request(app).get(base).expect(200);
    expect(lista.body).toHaveLength(1);
  });
});
