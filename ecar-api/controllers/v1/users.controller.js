import { findAll, findById, create } from '#root/services/users.service.js';
import { serializeUser, serializeUsersList } from '#root/serializers/v1/users.serializer.js';

export async function getUsers(req, res, next) {
    const users = await findAll();
    return res.json({ data: serializeUsersList(users) });
}

export async function getUser(req, res, next) {
    const user = await findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'Not found' });
    return res.json({ data: serializeUser(user) });
}

export async function createUser(req, res, next) {
    try {
        const user = await create(req.body);
        res.status(201).json(serializeUser(user));
    } catch (err) {
        next(err);
    }
}