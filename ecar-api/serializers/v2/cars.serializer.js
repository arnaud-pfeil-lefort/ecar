export function serializeCar(car) {
    return {
        id: car.id,
        creation_year: car.creation_year,
        phase: car.phase,
        color: car.color,
        type: car.type,
        gearbox: car.gearbox,
        kilometers: car.kilometers,
        critair: car.critair,
        weight: car.weight,
        state: car.state,
        doors_amount: car.doors_amount,
        places_amount: car.places_amount,
        id_model: car.id_model,
        id_engine: car.id_engine
    };
}

export function serializeCarsList(cars) {
    return cars.map(serializeCar);
}
