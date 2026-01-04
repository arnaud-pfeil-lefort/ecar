import Post from "../models/posts.model.js";
import Article from "../models/articles.model.js";
import Car from "../models/cars.model.js";
import Brand from "../models/brands.model.js";
import CarModel from "../models/models.model.js";
import Engine from "../models/engine.model.js";

const includeOptions = [
    {
        model: Article,
        include: [
            {
                model: Car,
                include: [
                    { 
                        model: CarModel,
                        include: [
                            { model: Brand }
                        ]
                    },
                    { model: Engine }
                ]
            }
        ]
    }
];

export async function findAll() {
    return Post.findAll({ include: includeOptions });
}

export async function findById(id) {
    return Post.findByPk(id, { include: includeOptions });
}

export async function create(data) {
    return Post.create(data);
}
