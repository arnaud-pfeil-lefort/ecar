import OrderDetail from "../models/order_details.model.js";

export async function findAll() {
    return OrderDetail.findAll();
}

export async function findById(idArticle_idOrder) {
    // composite PK — expect object { id_article, id_order }
    const { id_article, id_order } = idArticle_idOrder;
    return OrderDetail.findOne({ where: { id_article, id_order } });
}

export async function create(data) {
    return OrderDetail.create(data);
}
