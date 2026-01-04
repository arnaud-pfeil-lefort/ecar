export function serializePost(post) {
    const article = post.Article || {};
    const car = article.Car || {};
    const model = car.CarModel || {};
    const brand = model.Brand || {};
    const engine = car.Engine || {};

    return {
        id: post.id,
        title: post.title,
        description: post.description,
        created_at: post.created_at,
        updated_at: post.updated_at,
        is_feature: post.is_feature,
        is_visible: post.is_visible,
        id_article: post.id_article,
        images: post.images,
        // Flattened fields for frontend
        price: article.ttc_price ? `${article.ttc_price} €` : 'N/A',
        imageUri: post.images && post.images.length > 0 ? post.images[0] : 'https://placehold.co/600x400',
        name: `${brand.name || ''} ${model.name || ''}`.trim() || post.title,
        fuel: engine.energy || 'N/A',
        power: engine.power ? `${engine.power} hp` : 'N/A',
        km: car.kilometers ? `${car.kilometers} km` : 'N/A',
        year: car.creation_year ? `${car.creation_year}` : 'N/A',
        // Additional car details
        brand: brand.name || 'N/A',
        model: model.name || 'N/A',
        gearbox: car.gearbox === 'A' ? 'Automatique' : car.gearbox === 'M' ? 'Manuelle' : 'N/A',
        doors: car.doors_amount || 'N/A',
        seats: car.places_amount || 'N/A',
        color: car.color || 'N/A',
        kilometers: car.kilometers || 'N/A',
        energy: engine.energy || 'N/A',
    };
}

export function serializePostsList(posts) {
    return posts.map(serializePost);
}
