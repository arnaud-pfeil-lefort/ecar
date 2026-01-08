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

export async function update(id, data) {
    const accessory = await Accessory.findByPk(id);
    if (!accessory) return null;
    return accessory.update(data);
}

export async function destroy(id) {
    const accessory = await Accessory.findByPk(id);
    if (!accessory) return null;
    await accessory.destroy();
    return true;
}
