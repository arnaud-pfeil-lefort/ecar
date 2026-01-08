import { findAll, findById, create, update, destroy } from '#root/services/posts.service.js';
import { serializePostsList, serializePost } from '#root/serializers/v1/posts.serializer.js';

export async function getPosts(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializePostsList(items) });
}

export async function getPost(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializePost(item) });
}

export async function createPost(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json({ data: serializePost(item) });
    } catch (err) {
        next(err);
    }
}

export async function updatePost(req, res, next) {
    try {
        const item = await update(req.params.id, req.body);
        if (!item) return res.status(404).json({ error: 'Not found' });
        return res.json({ data: serializePost(item) });
    } catch (err) {
        next(err);
    }
}

export async function deletePost(req, res, next) {
    try {
        const result = await destroy(req.params.id);
        if (!result) return res.status(404).json({ error: 'Not found' });
        return res.status(204).send();
    } catch (err) {
        next(err);
    }
}
