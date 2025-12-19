export function serializeBrand(brand) {
    return {
        id: brand.id,
        name: brand.name,
        description: brand.description,
        logo: brand.logo
    };
}

export function serializeBrandsList(brands) {
    return brands.map(serializeBrand);
}
