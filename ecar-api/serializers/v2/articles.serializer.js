export function serializeArticle(a) {
    return {
        id: a.id,
        article_type: a.article_type,
        stock: a.stock,
        ttc_price: a.ttc_price,
    };
}

export function serializeArticlesList(items) {
    return items.map(serializeArticle);
}
