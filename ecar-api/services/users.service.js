import User from "../models/users.model.js";

export async function findAll() {
    return User.findAll();
}

export async function findById(id) {
    return User.findByPk(id);
}

export async function create(data) {
    return User.create(data);
}