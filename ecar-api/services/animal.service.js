import { Animal } from '../models/animal.model.js';

export async function findAll() {
    return Animal.findAll();
}

export async function findById(id) {
    return Animal.findByPk(id);
}

export async function create(animal_data) {
    return Animal.create(animal_data);
}