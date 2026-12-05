import type { Pool } from '../shared/db.ts';

export interface Ubicacion {
    id: number;
    nombre: string;
    pais: string;
    latitud: number;
    longitud: number;
}

export interface CrearUbicacionInput {
    nombre: string;
    pais: string;
    latitud: number;
    longitud: number;
}

export interface ActualizarUbicacionInput {
    nombre: string;
    pais: string;
    latitud: number;
    longitud: number;
}

export interface UbicacionRepository {
    list(): Promise<Ubicacion[]>;
    findById(id: number): Promise<Ubicacion | null>;
    create(input: CrearUbicacionInput): Promise<Ubicacion>;
    update(id: number, input: ActualizarUbicacionInput): Promise<Ubicacion | null>;
    remove(id: number): Promise<boolean>;
}

const COLUMNAS = 'id, nombre, pais, latitud, longitud';

export function createUbicacionRepository(pool: Pool): UbicacionRepository {
    return {
        async list() {
            const result = await pool.query<Ubicacion>(
                `SELECT ${COLUMNAS} FROM ubicacion ORDER BY id ASC`
            );
            return result.rows;
        },

        async findById(id: number) {
            const result = await pool.query<Ubicacion>(
                `SELECT ${COLUMNAS} FROM ubicacion WHERE id = $1`,
                [id]
            );
            return result.rows[0] ?? null;
        },

        async create(input: CrearUbicacionInput) {
            const result = await pool.query<Ubicacion>(
                `INSERT INTO ubicacion (nombre, pais, latitud, longitud)
         VALUES ($1, $2, $3, $4)
         RETURNING ${COLUMNAS}`,
                [input.nombre, input.pais, input.latitud, input.longitud]
            );
            return result.rows[0];
        },

        async update(id: number, input: ActualizarUbicacionInput) {
            const result = await pool.query<Ubicacion>(
                `UPDATE ubicacion
         SET nombre = $1, pais = $2, latitud = $3, longitud = $4
         WHERE id = $5
         RETURNING ${COLUMNAS}`,
                [input.nombre, input.pais, input.latitud, input.longitud, id]
            );
            return result.rows[0] ?? null;
        },

        async remove(id: number) {
            const result = await pool.query(
                'DELETE FROM ubicacion WHERE id = $1',
                [id]
            );
            return (result.rowCount ?? 0) > 0;
        },
    };
}