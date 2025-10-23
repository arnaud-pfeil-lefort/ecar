export function serializePostImage(img) {
    return {
        id: img.id,
        id_post: img.id_post,
        url: img.url
    };
}

export function serializePostImagesList(imgs) {
    return imgs.map(serializePostImage);
}
