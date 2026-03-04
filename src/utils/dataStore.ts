import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'src/data/json_db');

export async function getFilePath(dataset: string): Promise<string> {
    // Ensure the directory exists
    try {
        await fs.access(DATA_DIR);
    } catch {
        await fs.mkdir(DATA_DIR, { recursive: true });
    }
    return path.join(DATA_DIR, `${dataset}.json`);
}

export async function readData<T>(dataset: string, defaultValue: T): Promise<T> {
    try {
        const filePath = await getFilePath(dataset);
        const data = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data) as T;
    } catch (error: any) {
        if (error.code === 'ENOENT') {
            return defaultValue;
        }
        throw error;
    }
}

export async function writeData<T>(dataset: string, data: T): Promise<void> {
    const filePath = await getFilePath(dataset);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
