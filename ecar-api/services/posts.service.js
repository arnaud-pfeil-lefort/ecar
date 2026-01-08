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

export async function update(id, data) {
    const post = await Post.findByPk(id);
    if (!post) return null;
    return post.update(data);
}

export async function destroy(id) {
    const post = await Post.findByPk(id);
    if (!post) return null;
    await post.destroy();
    return true;
}
