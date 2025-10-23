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
