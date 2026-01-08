import { findAll, findById, create, update, destroy } from '#root/services/cars.service.js';
import { serializeCarsList, serializeCar } from '#root/serializers/v1/cars.serializer.js';

export async function getCars(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializeCarsList(items) });
}

export async function getCar(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeCar(item) });
}

export async function createCar(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json({ data: serializeCar(item) });
    } catch (err) {
        next(err);
    }
}

export async function updateCar(req, res, next) {
    try {
        const item = await update(req.params.id, req.body);
        if (!item) return res.status(404).json({ error: 'Not found' });
        return res.json({ data: serializeCar(item) });
    } catch (err) {
        next(err);
    }
}

export async function deleteCar(req, res, next) {
    try {
        const result = await destroy(req.params.id);
        if (!result) return res.status(404).json({ error: 'Not found' });
        return res.status(204).send();
    } catch (err) {
        next(err);
    }
}
