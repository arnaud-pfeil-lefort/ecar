import { findAll, findById, create, update, destroy } from '#root/services/order_details.service.js';
import { serializeOrderDetailsList, serializeOrderDetail } from '#root/serializers/v1/order_details.serializer.js';

export async function getOrderDetails(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializeOrderDetailsList(items) });
}

export async function getOrderDetail(req, res, next) {
    const item = await findById({ id_article: req.params.id_article, id_order: req.params.id_order });
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeOrderDetail(item) });
}

export async function createOrderDetail(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json({ data: serializeOrderDetail(item) });
    } catch (err) {
        next(err);
    }
}

export async function updateOrderDetail(req, res, next) {
    try {
        const item = await update({ id_article: req.params.id_article, id_order: req.params.id_order }, req.body);
        if (!item) return res.status(404).json({ error: 'Not found' });
        return res.json({ data: serializeOrderDetail(item) });
    } catch (err) {
        next(err);
    }
}

export async function deleteOrderDetail(req, res, next) {
    try {
        const result = await destroy({ id_article: req.params.id_article, id_order: req.params.id_order });
        if (!result) return res.status(404).json({ error: 'Not found' });
        return res.status(204).send();
    } catch (err) {
        next(err);
    }
}
