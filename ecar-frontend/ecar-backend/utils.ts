import type { Car, Model, Brand, Engine, Article, CarsResponse } from "./types";
import { constants as c } from "./constant.ts";
import { CallApi } from "./call-api.ts";


export async function getCars() {
    const { data: cars } = await CallApi("cars") as CarsResponse;
    const enrichedCars = [];

    for (const car of cars) {
        const article = await CallApi("articles", car.id) as { data: Article };
        const modelName = car.id_model ? (await CallApi("models", car.id_model)).data.name: "";
        const brandName = car.id_model ? (await CallApi("brands", (await CallApi("models", car.id_model)).data.id_brand)).data.name: "";
        const engineInfo = car.id_engine ? (await CallApi("engines", car.id_engine)).data : null;
        const name = brandName + " " + modelName;

        enrichedCars.push({
            id: car.id,
            name: name,
            color: car.color,
            type: car.type,
            gearbox: car.gearbox,
            kilometers: car.kilometers,
            critair: car.critair,
            model: modelName,
            brand: brandName,
            power: engineInfo ? engineInfo.power : null,
            energy: engineInfo ? engineInfo.energy : null,
            price: article.data.ttc_price ?? null,
        });
    }
    console.log(enrichedCars);

    return enrichedCars;
}
