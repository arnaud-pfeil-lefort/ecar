import type { Car, Model, Brand, Engine, Article } from "./types";
import { constants as c } from "./constant.ts";
import { CallApi } from "./call-api.ts";

/**
 * Version plus optimisé de la fonction getCars.
 * Utilisation des Promise.all pour effectuer les appels API simultanément et non l'un après l'autre comme la fonction originale.
 */

export async function getCars() {
    const { data: cars } = await CallApi("cars") as { data: Car[] };
    
    return Promise.all(
        cars.map(async (car) => {
            const [article, model, engine] = await Promise.all([
                CallApi("articles", car.id).then(res => (res as { data: Article }).data),
                car.id_model ? CallApi("models", car.id_model).then(res => (res as { data: Model }).data): Promise.resolve(null),
                car.id_engine ? CallApi("engines", car.id_engine).then(res => (res as { data: Engine }).data) : Promise.resolve(null),
            ]);

            const brand = model ? (await CallApi("brands", model.id_brand) as { data: Brand }).data: null;

            const enrichedCar = {
                id: car.id,
                name: `${brand?.name ?? ""} ${model?.name ?? ""}`.trim(),
                color: car.color,
                type: car.type,
                gearbox: car.gearbox,
                kilometers: car.kilometers,
                critair: car.critair,
                model: model?.name ?? null,
                brand: brand?.name ?? null,
                power: engine?.power ?? null,
                energy: engine?.energy ?? null,
                price: article?.ttc_price ?? null,
            };

            //console.log(`Voiture ${car.id} :`, enrichedCar.name);
            return enrichedCar;
        })
    );

}



/**
 * Ancienne version de la fonction getCars moins performante.
 * Effectue les appels API de manière séquentielle, ce qui peut être lent si le nombre de voitures est élevé.
 */

// export async function getCars() {
//     const { data: cars } = await CallApi("cars") as { data: Car[] };
//     const enrichedCars = [];

//     for (const car of cars) {
//         const article = await CallApi("articles", car.id) as { data: Article };
//         const model = car.id_model ? await CallApi("models", car.id_model) as { data: Model } : null;
//         const modelName = model ? model.data.name : "";
//         const brandName = model ? (await CallApi("brands", model.data.id_brand)).data.name : "";
//         const engine = car.id_engine ? (await CallApi("engines", car.id_engine)) as { data: Engine }: null;
//         const power = engine ? engine.data.power : null;
//         const energy = engine ? engine.data.energy : null;
//         const name = brandName + " " + modelName;

//         enrichedCars.push({
//             id: car.id,
//             name: name,
//             color: car.color,
//             type: car.type,
//             gearbox: car.gearbox,
//             kilometers: car.kilometers,
//             critair: car.critair,
//             model: modelName,
//             brand: brandName,
//             power: power,
//             energy: energy,
//             price: article.data.ttc_price ?? null,
//         });
//     }
//     console.log(enrichedCars);

//     return enrichedCars;
// }
