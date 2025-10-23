import Order from "../models/orders.model.js";

export async function findAll() {
    return Order.findAll();
}

export async function findById(id) {
    return Order.findByPk(id);
}

export async function create(data) {
    return Order.create(data);
}
