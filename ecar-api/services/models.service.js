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

export async function update(id, data) {
    const model = await CarModel.findByPk(id);
    if (!model) return null;
    return model.update(data);
}

export async function destroy(id) {
    const model = await CarModel.findByPk(id);
    if (!model) return null;
    await model.destroy();
    return true;
}
