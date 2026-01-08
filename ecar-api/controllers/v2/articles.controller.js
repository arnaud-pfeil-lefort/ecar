import { findAll, findById, create, update, destroy } from '#root/services/articles.service.js';
import { serializeArticlesList, serializeArticle } from '#root/serializers/v2/articles.serializer.js';

export async function getArticles(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializeArticlesList(items) });
}

export async function getArticle(req, res, next) {
    const item = await findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeArticle(item) });
}

export async function createArticle(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json({ data: serializeArticle(item) });
    } catch (err) {
        next(err);
    }
}

export async function updateArticle(req, res, next) {
    try {
        const item = await update(req.params.id, req.body);
        if (!item) return res.status(404).json({ error: 'Not found' });
        return res.json({ data: serializeArticle(item) });
    } catch (err) {
        next(err);
    }
}

export async function deleteArticle(req, res, next) {
    try {
        const result = await destroy(req.params.id);
        if (!result) return res.status(404).json({ error: 'Not found' });
        return res.status(204).send();
    } catch (err) {
        next(err);
    }
}
