// Acceso a datos (SQL) para el recurso ubicaciones.
// Usa consultas parametrizadas ($1, $2, …) para impedir inyección SQL.
import type { Pool } from '../shared/db.ts';
import type {
    ActualizarUbicacionInput,
    CrearUbicacionInput,
    Ubicacion,
} from './ubicacion.model.ts';

export type {
    ActualizarUbicacionInput,
    CrearUbicacionInput,
    Ubicacion,
};

export interface UbicacionRepository {
    list(): Promise<Ubicacion[]>;
    findById(id: number): Promise<Ubicacion | null>;
    create(input: CrearUbicacionInput): Promise<Ubicacion>;
    update(id: number, input: ActualizarUbicacionInput): Promise<Ubicacion | null>;
    remove(id: number): Promise<boolean>;
}

export function createUbicacionRepository(pool: Pool): UbicacionRepository {
    return {
        async list() {
            const { rows } = await pool.query<Ubicacion>(
                `SELECT id, nombre, pais, latitud, longitud
         FROM ubicacion
         ORDER BY id ASC`
            );
            return rows;
        },

        async findById(id) {
            const { rows } = await pool.query<Ubicacion>(
                `SELECT id, nombre, pais, latitud, longitud
         FROM ubicacion
         WHERE id = $1`,
                [id]
            );
            return rows[0] ?? null;
        },

        async create({ nombre, pais, latitud, longitud }) {
            const { rows } = await pool.query<Ubicacion>(
                `INSERT INTO ubicacion (nombre, pais, latitud, longitud)
         VALUES ($1, $2, $3, $4)
         RETURNING id, nombre, pais, latitud, longitud`,
                [nombre, pais, latitud, longitud]
            );
            return rows[0]!;
        },

        async update(id, { nombre, pais, latitud, longitud }) {
            const { rows } = await pool.query<Ubicacion>(
                `UPDATE ubicacion
         SET nombre = $2, pais = $3, latitud = $4, longitud = $5
         WHERE id = $1
         RETURNING id, nombre, pais, latitud, longitud`,
                [id, nombre, pais, latitud, longitud]
            );
            return rows[0] ?? null;
        },

        async remove(id) {
            const result = await pool.query(
                'DELETE FROM ubicacion WHERE id = $1',
                [id]
            );
            return (result.rowCount ?? 0) > 0;
        },
    };
}