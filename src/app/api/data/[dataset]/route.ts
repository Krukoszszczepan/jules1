import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/utils/dataStore';

export async function GET(
    request: NextRequest,
    { params }: { params: { dataset: string } }
) {
    try {
        const dataset = params.dataset;
        const data = await readData(dataset, []);
        return NextResponse.json(data);
    } catch (error) {
        console.error(`Error reading dataset ${params.dataset}:`, error);
        return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
    }
}

export async function POST(
    request: NextRequest,
    { params }: { params: { dataset: string } }
) {
    try {
        const dataset = params.dataset;
        const body = await request.json();
        await writeData(dataset, body);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(`Error writing dataset ${params.dataset}:`, error);
        return NextResponse.json({ error: 'Failed to write data' }, { status: 500 });
    }
}
