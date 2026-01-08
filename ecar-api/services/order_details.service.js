import OrderDetail from "../models/order_details.model.js";

export async function findAll() {
    return OrderDetail.findAll();
}

export async function findById(idArticle_idOrder) {
    const { id_article, id_order } = idArticle_idOrder;
    return OrderDetail.findOne({ where: { id_article, id_order } });
}

export async function create(data) {
    return OrderDetail.create(data);
}

export async function update(idArticle_idOrder, data) {
    const { id_article, id_order } = idArticle_idOrder;
    const orderDetail = await OrderDetail.findOne({ where: { id_article, id_order } });
    if (!orderDetail) return null;
    return orderDetail.update(data);
}

export async function destroy(idArticle_idOrder) {
    const { id_article, id_order } = idArticle_idOrder;
    const orderDetail = await OrderDetail.findOne({ where: { id_article, id_order } });
    if (!orderDetail) return null;
    await orderDetail.destroy();
    return true;
}
