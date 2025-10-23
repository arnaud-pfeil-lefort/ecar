import Engine from "../models/engine.model.js";

export async function findAll() {
    return Engine.findAll();
}

export async function findById(id) {
    return Engine.findByPk(id);
}

export async function create(data) {
    return Engine.create(data);
}
