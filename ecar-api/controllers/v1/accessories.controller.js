import { findAll, findById, create, update, destroy } from '#root/services/accessories.service.js';
import { serializeAccessoriesList, serializeAccessory } from '#root/serializers/v1/accessories.serializer.js';

export async function getAccessories(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializeAccessoriesList(items) });
}

export async function getAccessory(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeAccessory(item) });
}

export async function createAccessory(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json({ data: serializeAccessory(item) });
    } catch (err) {
        next(err);
    }
}

export async function updateAccessory(req, res, next) {
    try {
        const item = await update(req.params.id, req.body);
        if (!item) return res.status(404).json({ error: 'Not found' });
        return res.json({ data: serializeAccessory(item) });
    } catch (err) {
        next(err);
    }
}

export async function deleteAccessory(req, res, next) {
    try {
        const result = await destroy(req.params.id);
        if (!result) return res.status(404).json({ error: 'Not found' });
        return res.status(204).send();
    } catch (err) {
        next(err);
    }
}
