import { constants as c } from "./constant.ts";

async function CallApi(content: string) {
    try {
        const res = await fetch(`${c.URL}/${c.VERSION}/${content}`);
        const data = await res.json();
        console.log('API Response:', data);

        const first = Object.values(data)[0];
        return first;
    } catch (error) {
        console.error('Error calling API:', error);
        return null; 
    }
}

export { CallApi };