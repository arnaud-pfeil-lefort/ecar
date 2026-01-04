export function serializeOrderDetail(d) {
    return {
        id_article: d.id_article,
        id_order: d.id_order,
        quantity: d.quantity
    };
}

export function serializeOrderDetailsList(items) {
    return items.map(serializeOrderDetail);
}
