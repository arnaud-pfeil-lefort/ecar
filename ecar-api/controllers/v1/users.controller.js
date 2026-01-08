import { findAll, findById, create, update, destroy } from '#root/services/users.service.js';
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
        res.status(201).json({ data: serializeUser(user) });
    } catch (err) {
        next(err);
    }
}

export async function updateUser(req, res, next) {
    try {
        const user = await update(req.params.id, req.body);
        if (!user) return res.status(404).json({ error: 'Not found' });
        return res.json({ data: serializeUser(user) });
    } catch (err) {
        next(err);
    }
}

export async function deleteUser(req, res, next) {
    try {
        const result = await destroy(req.params.id);
        if (!result) return res.status(404).json({ error: 'Not found' });
        return res.status(204).send();
    } catch (err) {
        next(err);
    }
}