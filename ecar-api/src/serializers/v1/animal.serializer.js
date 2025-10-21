
// Ressource serializer
export function serializeAnimal(animal) {
    return {
        id: animal.id,
        name: animal.name,
        age: animal.age,
        createdAt: animal.createdAt,
        updatedAt: animal.updatedAt
    };
}

// Collection serializer
export function serializeList(animals) {
    return animals.map(serializeAnimal);
}
