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

export async function update(id, data) {
    const order = await Order.findByPk(id);
    if (!order) return null;
    return order.update(data);
}

export async function destroy(id) {
    const order = await Order.findByPk(id);
    if (!order) return null;
    await order.destroy();
    return true;
}
