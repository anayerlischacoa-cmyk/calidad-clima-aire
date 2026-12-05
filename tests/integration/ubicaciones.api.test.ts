// Prueba de integración: la API completa contra un PostgreSQL REAL (base de pruebas).
// Requisito: la base debe estar corriendo → docker compose up -d
import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
    process.loadEnvFile('.env');
} catch {
    // En CI no hay .env.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

beforeEach(async () => {
    await pool.query('TRUNCATE ubicacion RESTART IDENTITY CASCADE');
});

afterAll(async () => {
    await pool.end();
});

describe('API /api/ubicaciones', () => {
    it('GET /api/health responde ok', async () => {
        const res = await request(app).get('/api/health');
        expect(res.status).toBe(200);
        expect(res.body).toEqual({ status: 'ok' });
    });

    it('crea una ubicación y la devuelve en la lista', async () => {
        const created = await request(app).post('/api/ubicaciones').send({
            nombre: 'Ocumare del Tuy',
            pais: 'Venezuela',
            latitud: 10.1235,
            longitud: -66.7742,
        });
        expect(created.status).toBe(201);
        expect(created.body).toMatchObject({
            id: 1,
            nombre: 'Ocumare del Tuy',
            pais: 'Venezuela',
            latitud: 10.1235,
            longitud: -66.7742,
        });

        const list = await request(app).get('/api/ubicaciones');
        expect(list.status).toBe(200);
        expect(list.body).toHaveLength(1);
    });

    it('rechaza datos inválidos o coordenadas fuera de rango con 400', async () => {
        const res = await request(app).post('/api/ubicaciones').send({
            nombre: '   ',
            pais: 'Venezuela',
            latitud: 120,
            longitud: -66,
        });
        expect(res.status).toBe(400);
        expect(res.body.error).toBe('Datos no válidos');
    });

    it('edita una ubicación existente', async () => {
        await request(app).post('/api/ubicaciones').send({
            nombre: 'Ocumare del Tuy',
            pais: 'Venezuela',
            latitud: 10.1235,
            longitud: -66.7742,
        });
        const res = await request(app).put('/api/ubicaciones/1').send({
            nombre: 'Ocumare del Tuy',
            pais: 'Venezuela',
            latitud: 10.125,
            longitud: -66.775,
        });
        expect(res.status).toBe(200);
        expect(res.body).toMatchObject({
            id: 1,
            latitud: 10.125,
            longitud: -66.775,
        });
    });

    it('elimina una ubicación y luego responde 404', async () => {
        await request(app).post('/api/ubicaciones').send({
            nombre: 'Temporal',
            pais: 'Venezuela',
            latitud: 10.1,
            longitud: -66.7,
        });
        expect((await request(app).delete('/api/ubicaciones/1')).status).toBe(204);
        expect((await request(app).get('/api/ubicaciones/1')).status).toBe(404);
    });

    it('no permite inyección SQL en el nombre: se guarda como texto', async () => {
        const malicious = "x'); DROP TABLE ubicacion; --";
        const res = await request(app).post('/api/ubicaciones').send({
            nombre: malicious,
            pais: 'Venezuela',
            latitud: 10.1235,
            longitud: -66.7742,
        });
        expect(res.status).toBe(201);
        expect(res.body.nombre).toBe(malicious);
        expect((await request(app).get('/api/ubicaciones')).body).toHaveLength(1);
    });
});