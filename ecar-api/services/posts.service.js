import Post from "../models/posts.model.js";

export async function findAll() {
    return Post.findAll();
}

export async function findById(id) {
    return Post.findByPk(id);
}

export async function create(data) {
    return Post.create(data);
}
