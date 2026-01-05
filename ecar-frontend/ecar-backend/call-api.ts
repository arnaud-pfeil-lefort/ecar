import { constants as c } from "./constant.ts";

/**
 * L'appel API utilise le même format dans toute l'application.
 * On centralise donc la logique d'appel dans cette fonction réutilisable. 
 */


async function CallApi(content: string, id?: number | string, options?: RequestInit) {
    try {
        const endpoint = id !== undefined ? `${content}/${id}` : content;
        const res = await fetch(`${c.URL}/${c.VERSION}/${endpoint}`, options);
        const data = await res.json();
        return data;

    } catch (error) {
        console.error("Error calling API:", error);
        return null;
    }
}

export { CallApi };