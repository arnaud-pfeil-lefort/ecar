import Car from "../models/cars.model.js";

export async function findAll() {
    return Car.findAll();
}

export async function findById(id) {
    return Car.findByPk(id);
}

export async function create(data) {
    return Car.create(data);
}
