import { findAll, findById, create } from '#root/services/models.service.js';
import { serializeModelsList, serializeModel } from '#root/serializers/v2/models.serializer.js';

export async function getModels(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializeModelsList(items) });
}

export async function getModel(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeModel(item) });
}

export async function createModel(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json(serializeModel(item));
    } catch (err) {
        next(err);
    }
}
