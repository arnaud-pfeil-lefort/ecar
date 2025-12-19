export function serializeEngine(engine) {
    return {
        id: engine.id,
        capacity: engine.capacity,
        power: engine.power,
        torque: engine.torque,
        energy: engine.energy
    };
}

export function serializeEnginesList(engines) {
    return engines.map(serializeEngine);
}
