export function serializeUserFavorite(f) {
    return {
        id_user: f.id_user,
        id_article: f.id_article
    };
}

export function serializeUserFavoritesList(items) {
    return items.map(serializeUserFavorite);
}
