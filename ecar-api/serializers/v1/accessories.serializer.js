export function serializeAccessory(a) {
    return {
        id: a.id,
        name: a.name,
        slug: a.slug,
        description: a.description
    };
}

export function serializeAccessoriesList(items) {
    return items.map(serializeAccessory);
}
