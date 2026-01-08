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

export async function update(id, data) {
    const engine = await Engine.findByPk(id);
    if (!engine) return null;
    return engine.update(data);
}

export async function destroy(id) {
    const engine = await Engine.findByPk(id);
    if (!engine) return null;
    await engine.destroy();
    return true;
}
