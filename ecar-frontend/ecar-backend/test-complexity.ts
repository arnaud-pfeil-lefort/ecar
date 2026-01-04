import { performance } from "node:perf_hooks";
import { getCars } from "./utils.ts";

/**
 * Mesure le temps d'exécution d'une fonction asynchrone.
 * Utilisé ici pour mesurer la complexité des différentes versions de la fonction getCars.
 */


async function measure(label: string, fn: () => Promise<unknown>) {
    const start = performance.now();
    const result = await fn();
    const end = performance.now();
    console.log(`${label} : ${(end - start).toFixed(2)} ms`);
    return result;
}


measure("getCars", getCars);