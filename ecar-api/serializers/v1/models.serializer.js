export function serializeModel(m) {
    return {
        id: m.id,
        name: m.name,
        phase: m.phase,
        id_brand: m.id_brand,
        available_colors: m.available_colors,
        images: m.images
    };
}

export function serializeModelsList(models) {
    return models.map(serializeModel);
}
