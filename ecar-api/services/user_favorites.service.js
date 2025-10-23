import UserFavorite from "../models/user_favorites.model.js";

export async function findAll() {
    return UserFavorite.findAll();
}

export async function findById(idUser_idArticle) {
    const { id_user, id_article } = idUser_idArticle;
    return UserFavorite.findOne({ where: { id_user, id_article } });
}

export async function create(data) {
    return UserFavorite.create(data);
}
