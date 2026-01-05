export function serializeUserFavorite(f) {
    const article = f.Article || {};
    const car = article.Car || {};
    const model = car.CarModel || {};
    const brand = model.Brand || {};
    const engine = car.Engine || {};
    const posts = article.Posts || [];
    const post = posts.length > 0 ? posts[0] : null;

    // Créer un objet post-like à partir de l'article
    const postData = {
        id: post?.id || article.id,
        id_article: article.id,
        price: article.ttc_price ? `${article.ttc_price} €` : 'N/A',
        imageUri: (post?.images && post.images.length > 0) ? post.images[0] : 'https://placehold.co/600x400',
        name: `${brand.name || ''} ${model.name || ''}`.trim() || post?.title || 'N/A',
        title: post?.title || `${brand.name || ''} ${model.name || ''}`.trim(),
        fuel: engine.energy || 'N/A',
        power: engine.power ? `${engine.power} hp` : 'N/A',
        km: car.kilometers ? `${car.kilometers} km` : 'N/A',
        year: car.creation_year ? new Date(car.creation_year).getFullYear() : 'N/A',
        brand: brand.name || 'N/A',
        model: model.name || 'N/A',
        gearbox: car.gearbox === 'A' ? 'Automatique' : car.gearbox === 'M' ? 'Manuelle' : 'N/A',
        doors: car.doors_amount || 'N/A',
        seats: car.places_amount || 'N/A',
        color: car.color || 'N/A',
        kilometers: car.kilometers || 'N/A',
        energy: engine.energy || 'N/A',
    };

    return {
        id_user: f.id_user,
        id_article: f.id_article,
        post: postData
    };
}

export function serializeUserFavoritesList(items) {
    return items.map(serializeUserFavorite);
}
