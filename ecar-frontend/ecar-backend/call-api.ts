import { constants as c } from "./constant.ts";
import type { Car, Article, Model, Engine, Brand, CarsResponse, ArticlesResponse } from "./types.ts"



async function CallApi(content: string, id?: number | string) {
    try {
        const endpoint = id !== undefined ? `${content}/${id}` : content;

        const res = await fetch(`${c.URL}/${c.VERSION}/${endpoint}`);
        const data = await res.json();
        //console.log("API Response:", data);

        // Si la réponse est un objet ou une liste, on renvoie directement data
        return data;
    } catch (error) {
        console.error("Error calling API:", error);
        return null;
    }
}





// const res = (await CallApi("cars")) as CarsResponse;

// for (const car of res.data) {
//     let article = await CallApi("articles", car.id) as Article;
//     console.log(car.id, car.color, car.type, car.kilometers, article.stock);
// }

// let car: { data: Car } = await CallApi("cars",1) as { data: Car };
// let article: { data: Article } = await CallApi("articles", car.data.id) as { data: Article };
// console.log(car.data.id, car.data.color, car.data.type, car.data.kilometers, article.data.stock);

// let cars = await CallApi("cars") as CarsResponse;
// for (const carItem of cars.data) {
//     let articleItem: { data: Article } = await CallApi("articles", carItem.id) as { data: Article };
//     let model : { data: Model } = await CallApi("models", carItem.id_model!) as { data: Model };
//     console.log(articleItem.data.price, model.data.name);
// }

// let car: { data: Car } = await CallApi("cars",9) as { data: Car };
// let article: { data: Article } = await CallApi("articles", car.data.id) as { data: Article };
// let model : { data: Model } = await CallApi("models", car.data.id_model!) as { data: Model };
// console.log(car.data.id, car.data.color, model.data.name, article.data.price);
// console.log(car.data.id, car.data.color);

export { CallApi };