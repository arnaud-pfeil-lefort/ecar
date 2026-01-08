import { findAll, findById, create, update, destroy } from '#root/services/engines.service.js';
import { serializeEngine, serializeEnginesList } from '#root/serializers/v1/engines.serializer.js';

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
        res.status(201).json({ data: serializeEngine(item) });
    } catch (err) {
        next(err);
    }
}

export async function updateEngine(req, res, next) {
    try {
        const item = await update(req.params.id, req.body);
        if (!item) return res.status(404).json({ error: 'Not found' });
        return res.json({ data: serializeEngine(item) });
    } catch (err) {
        next(err);
    }
}

export async function deleteEngine(req, res, next) {
    try {
        const result = await destroy(req.params.id);
        if (!result) return res.status(404).json({ error: 'Not found' });
        return res.status(204).send();
    } catch (err) {
        next(err);
    }
}
