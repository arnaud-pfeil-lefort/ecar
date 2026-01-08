import Brand from "../models/brands.model.js";

export async function findAll() {
    return Brand.findAll();
}

export async function findById(id) {
    return Brand.findByPk(id);
}

export async function create(data) {
    return Brand.create(data);
}

export async function update(id, data) {
    const brand = await Brand.findByPk(id);
    if (!brand) return null;
    return brand.update(data);
}

export async function destroy(id) {
    const brand = await Brand.findByPk(id);
    if (!brand) return null;
    await brand.destroy();
    return true;
}
