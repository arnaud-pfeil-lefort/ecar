import PostImage from "../models/post_images.model.js";

export async function findAll() {
    return PostImage.findAll();
}

export async function findById(id) {
    return PostImage.findByPk(id);
}

export async function create(data) {
    return PostImage.create(data);
}
