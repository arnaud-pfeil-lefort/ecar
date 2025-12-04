import { findAll, findById, create } from '#root/services/post_images.service.js';
import { serializePostImagesList, serializePostImage } from '#root/serializers/v1/post_images.serializer.js';

export async function getPostImages(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializePostImagesList(items) });
}

export async function getPostImage(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializePostImage(item) });
}

export async function createPostImage(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json(serializePostImage(item));
    } catch (err) {
        next(err);
    }
}
