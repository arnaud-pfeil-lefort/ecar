import { readFile, writeFile } from "fs/promises";

export async function read_json(file_path) {
    const data = await readFile(file_path, 'utf-8');
    return JSON.parse(data);
}

export async function write_json(file_path, json_data) {
    const data = JSON.stringify(json_data, null, 2);
    await writeFile(file_path, data, 'utf-8');
}
