import { OpenAI } from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function GET() {
  try {
    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant that generates product descriptions for a jewelry e-commerce website.",
        },
        {
          role: "user",
          content:
            "Generate a product description for a gold necklace with a diamond pendant.",
        },
      ],
      model: "gpt-3.5-turbo",
    });

    return NextResponse.json({
      description: completion.choices[0].message.content,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
