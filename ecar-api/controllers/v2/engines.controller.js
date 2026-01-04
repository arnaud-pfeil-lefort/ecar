import { findAll, findById, create } from '#root/services/engines.service.js';
import { serializeEngine, serializeEnginesList } from '#root/serializers/v2/engines.serializer.js';

export async function getEngines(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializeEnginesList(items) });
}

export async function getEngine(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeEngine(item) });
}

export async function createEngine(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json(serializeEngine(item));
    } catch (err) {
        next(err);
    }
}
