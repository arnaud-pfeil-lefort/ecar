import UserFavorite from "../models/user_favorites.model.js";
import Article from "../models/articles.model.js";
import Brand from "../models/brands.model.js";
import CarModel from "../models/models.model.js";
import Car from "../models/cars.model.js";
import Engine from "../models/engine.model.js";
import Post from "../models/posts.model.js";

export async function findAll() {
    return UserFavorite.findAll({
        include: [{
            model: Article,
            include: [
                { model: Post },
                {
                    model: Car,
                    include: [
                        { model: Engine },
                        { 
                            model: CarModel,
                            include: [{ model: Brand }]
                        }
                    ]
                }
            ]
        }]
    });
}

export async function findById(idUser_idArticle) {
    const { id_user, id_article } = idUser_idArticle;
    return UserFavorite.findOne({ where: { id_user, id_article } });
}

export async function findByUserId(userId) {
    return UserFavorite.findAll({
        where: { id_user: userId },
        include: [{
            model: Article,
            include: [
                { model: Post },
                {
                    model: Car,
                    include: [
                        { model: Engine },
                        { 
                            model: CarModel,
                            include: [{ model: Brand }]
                        }
                    ]
                }
            ]
        }]
    });
}

export async function create(data) {
    return UserFavorite.create(data);
}

export async function remove(idUser_idArticle) {
    const { id_user, id_article } = idUser_idArticle;
    return UserFavorite.destroy({ where: { id_user, id_article } });
}

