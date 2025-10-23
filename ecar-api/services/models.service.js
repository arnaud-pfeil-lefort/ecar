import CarModel from "../models/models.model.js";

export async function findAll() {
    return CarModel.findAll();
}

export async function findById(id) {
    return CarModel.findByPk(id);
}

export async function create(data) {
    return CarModel.create(data);
}
