import Animal from '../../models/animal.model.js';

export async function getAnimals(req, res, next) {
    const animals = await Animal.findAll();
    res.status(200).json({
        data: animals,
        meta: { version: "2.0" }
    });
}

export async function createAnimal(req, res, next) {
    try {
        const { name, age } = req.body;
        const created = await Animal.create({ name, age });
        res.status(201).json(created);
    } catch (error) {
        next(error);
    }
}