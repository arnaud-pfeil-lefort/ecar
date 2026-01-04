export function serializeOrder(o) {
    return {
        id: o.id,
        id_user: o.id_user,
        date_transaction: o.date_transaction,
    };
}

export function serializeOrdersList(items) {
    return items.map(serializeOrder);
}
