import { performance } from "node:perf_hooks";
import { CallApi } from "./call-api.ts";
import type { Car, Article, Model, Engine, Brand, CarsResponse } from "./types.ts";
import { constants as c } from "./constant.ts";
import { getCars } from "./utils.ts";


async function measure(label: string, fn: () => Promise<unknown>) {
    const start = performance.now();
    const result = await fn();
    const end = performance.now();
    console.log(`${label} : ${(end - start).toFixed(2)} ms`);
    return result;
}


measure("getCars", getCars);