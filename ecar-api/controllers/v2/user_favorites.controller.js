import { findAll, findById, findByUserId, create } from '#root/services/user_favorites.service.js';
import { serializeUserFavoritesList, serializeUserFavorite } from '#root/serializers/v2/user_favorites.serializer.js';

export async function getUserFavorites(req, res, next) {
    const items = await findAll();
    return res.json({ data: serializeUserFavoritesList(items) });
}

export async function getUserFavoritesByUser(req, res, next) {
    const items = await findByUserId(req.params.id_user);
    return res.json({ data: serializeUserFavoritesList(items) });
}

export async function getUserFavorite(req, res, next) {
    const item = await findById({ id_user: req.params.id_user, id_article: req.params.id_article });
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeUserFavorite(item) });
}

export async function createUserFavorite(req, res, next) {
    try {
        const item = await create(req.body);
        res.status(201).json(serializeUserFavorite(item));
    } catch (err) {
        next(err);
    }
}
