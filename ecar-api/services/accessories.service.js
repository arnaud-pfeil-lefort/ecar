import Accessory from "../models/accessories.model.js";

export async function findAll() {
    return Accessory.findAll();
}

export async function findById(id) {
    return Accessory.findByPk(id);
}

export async function create(data) {
    return Accessory.create(data);
}
