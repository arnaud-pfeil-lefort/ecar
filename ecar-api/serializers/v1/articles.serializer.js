export function serializeArticle(a) {
    return {
        id: a.id,
        article_type: a.article_type,
        created_at: a.created_at,
        updated_at: a.updated_at,
        stock: a.stock,
        ht_price: a.ht_price,
        ttc_price: a.ttc_price,
        tva: a.tva
    };
}

export function serializeArticlesList(items) {
    return items.map(serializeArticle);
}
