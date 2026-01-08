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

export async function update(id, data) {
    const car = await Car.findByPk(id);
    if (!car) return null;
    return car.update(data);
}

export async function destroy(id) {
    const car = await Car.findByPk(id);
    if (!car) return null;
    await car.destroy();
    return true;
}
