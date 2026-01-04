export function serializePost(post) {
    return {
        id: post.id,
        title: post.title,
        description: post.description,
        created_at: post.created_at,
        updated_at: post.updated_at,
        is_feature: post.is_feature,
        is_visible: post.is_visible,
        id_article: post.id_article,
        images: post.images
    };
}

export function serializePostsList(posts) {
    return posts.map(serializePost);
}
