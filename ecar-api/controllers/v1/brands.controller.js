import { findAll, findById, create } from '#root/services/brands.service.js';
import { serializeBrandsList, serializeBrand } from '#root/serializers/v1/brands.serializer.js';

export async function getBrands(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializeBrandsList(items) });
}

export async function getBrand(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeBrand(item) });
}

export async function createBrand(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json(serializeBrand(item));
    } catch (err) {
        next(err);
    }
}
