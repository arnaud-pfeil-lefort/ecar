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

export async function update(id, data) {
    const article = await Article.findByPk(id);
    if (!article) return null;
    return article.update(data);
}

export async function destroy(id) {
    const article = await Article.findByPk(id);
    if (!article) return null;
    await article.destroy();
    return true;
}
