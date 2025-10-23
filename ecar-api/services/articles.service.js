import Article from "../models/articles.model.js";

export async function findAll() {
    return Article.findAll();
}

export async function findById(id) {
    return Article.findByPk(id);
}

export async function create(data) {
    return Article.create(data);
}
