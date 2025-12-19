import { findAll, findById, create } from '#root/services/articles.service.js';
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
        res.status(201).json(serializeArticle(item));
    } catch (err) {
        next(err);
    }
}
