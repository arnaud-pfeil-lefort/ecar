import { findAll, findById, create } from '../services/engines.service.js';
import Engine from '../models/engine.model.js';
import { serializeCarsList } from '../serializers/v1/cars.serializer.js';

export async function getEngines(req, res, next) {
    const items = await findAll();
    return res.json({ data: items });
}

export async function getEngine(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: item });
}

export async function createEngine(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json(item);
    } catch (err) {
        next(err);
    }
}
