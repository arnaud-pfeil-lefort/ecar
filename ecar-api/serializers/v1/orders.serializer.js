export function serializeOrder(o) {
    return {
        id: o.id,
        id_user: o.id_user,
        date_transaction: o.date_transaction,
        ttc_price: o.ttc_price,
        ht_price: o.ht_price,
        tva: o.tva
    };
}

export function serializeOrdersList(items) {
    return items.map(serializeOrder);
}
