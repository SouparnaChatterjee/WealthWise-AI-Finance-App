import { NextRequest, NextResponse } from 'next/server';
import { generateChatResponse } from '@/lib/ai/openai';

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages are required' },
        { status: 400 }
      );
    }

    console.log('Received messages:', messages);

    const context = `
      This is a financial advisory conversation. 
      Provide helpful, specific financial advice based on the question.
    `;

    console.log('Calling OpenAI...');
    const response = await generateChatResponse(messages, context);
    console.log('OpenAI response:', response);

    return NextResponse.json({ message: response });
  } catch (error) {
    console.error('AI Chat error details:', error);
    return NextResponse.json(
      { message: 'I apologize, but I encountered an error. Please try again later.' },
      { status: 200 }
    );
  }
}
