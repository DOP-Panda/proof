import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const responsesFilePath = path.join(process.cwd(), 'responses.json');

type ResponseData = {
  yes: number;
  no: number;
};

async function getResponses(): Promise<ResponseData> {
  try {
    const data = await fs.readFile(responsesFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If the file doesn't exist, initialize it
    return { yes: 0, no: 0 };
  }
}

export async function POST(request: Request) {
  try {
    const { answer } = await request.json();
    if (answer !== 'yes' && answer !== 'no') {
      return NextResponse.json({ message: 'Invalid answer' }, { status: 400 });
    }

    const responses = await getResponses();
    
    if (answer === 'yes') {
      responses.yes += 1;
    } else {
      responses.no += 1;
    }

    await fs.writeFile(responsesFilePath, JSON.stringify(responses, null, 2));

    return NextResponse.json({ message: 'Response logged successfully', data: responses });
  } catch (error) {
    console.error('Failed to log response:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const responses = await getResponses();
    return NextResponse.json(responses);
  } catch (error) {
    console.error('Failed to get responses:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
