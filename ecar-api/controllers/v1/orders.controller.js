import { findAll, findById, create } from '#root/services/orders.service.js';
import { serializeOrdersList, serializeOrder } from '#root/serializers/v1/orders.serializer.js';

export async function getOrders(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializeOrdersList(items) });
}

export async function getOrder(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeOrder(item) });
}

export async function createOrder(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json(serializeOrder(item));
    } catch (err) {
        next(err);
    }
}
