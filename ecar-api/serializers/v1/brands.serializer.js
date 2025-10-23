export function serializeBrand(brand) {
    return {
        id: brand.id,
        name: brand.name,
        decription: brand.decription
    };
}

export function serializeBrandsList(brands) {
    return brands.map(serializeBrand);
}
