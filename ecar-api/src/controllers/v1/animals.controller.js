import Animal from '../../models/animal.model.js';
import { findAll, create } from '../../services/animal.service.js';
import { serializeAnimal, serializeList } from '../../serializers/v1/animal.serializer.js';

export async function getAnimals(req, res, next) {
    const animals = await findAll();
    res.status(200).json({
        data: serializeList(animals),
        meta: { version: "1.0" }
    });
}

export async function createAnimal(req, res, next) {
    try {
        const animal = await create(req.body);
        res.status(201).json(serializeAnimal(animal));
    } catch (error) {
        next(error);
    }
}