import { Router } from 'express';
import { z } from 'zod';
import type { UbicacionRepository } from './ubicacion.repository.ts';

const IdParam = z.coerce.number().int().positive();

const UbicacionBody = z.object({
    nombre: z.string().trim().min(1).max(120),
    pais: z.string().trim().min(1).max(120),
    latitud: z.number().finite().min(-90).max(90),
    longitud: z.number().finite().min(-180).max(180),
});

export function createUbicacionRouter(ubicaciones: UbicacionRepository): Router {
    const router = Router();

    router.get('/', async (_req, res, next) => {
        try {
            res.json(await ubicaciones.list());
        } catch (err) {
            next(err);
        }
    });

    router.get('/:id', async (req, res, next) => {
        try {
            const id = IdParam.parse(req.params.id);
            const item = await ubicaciones.findById(id);
            if (!item) {
                res.status(404).json({ error: 'Ubicación no encontrada' });
                return;
            }
            res.json(item);
        } catch (err) {
            next(err);
        }
    });

    router.post('/', async (req, res, next) => {
        try {
            const input = UbicacionBody.parse(req.body);
            const created = await ubicaciones.create(input);
            res.status(201).json(created);
        } catch (err) {
            next(err);
        }
    });

    router.put('/:id', async (req, res, next) => {
        try {
            const id = IdParam.parse(req.params.id);
            const input = UbicacionBody.parse(req.body);
            const updated = await ubicaciones.update(id, input);
            if (!updated) {
                res.status(404).json({ error: 'Ubicación no encontrada' });
                return;
            }
            res.json(updated);
        } catch (err) {
            next(err);
        }
    });

    router.delete('/:id', async (req, res, next) => {
        try {
            const id = IdParam.parse(req.params.id);
            const removed = await ubicaciones.remove(id);
            res.status(removed ? 204 : 404).end();
        } catch (err) {
            next(err);
        }
    });

    return router;
}