import Groq from "groq-sdk";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { templateId, category, details, language = "en" } = await req.json();

        const apiKey = process.env.GROQ_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: "GROQ_API_KEY is not configured" },
                { status: 500 }
            );
        }

        const groq = new Groq({ apiKey });

        const prompt = `
      You are an expert legal and professional document drafter.
      Please generate a ${category} document of type "${templateId}".
      
      Language: ${language}
      
      Details provided by the user:
      ${JSON.stringify(details)}
      
      Instructions:
      1. Create a complete, professional, and well-formatted document.
      2. Use simple Markdown formatting (headers, bold for key terms).
      3. Ensure the tone is appropriate for a ${category} document (e.g., formal for legal/court, precise for police).
      4. Fill in any missing standard clauses based on the document type.
      5. Do not include any conversational text, just the document content.
    `;

        const completion = await groq.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "llama-3.3-70b-versatile",
            temperature: 0.5,
        });

        const text = completion.choices[0]?.message?.content || "";

        return NextResponse.json({ content: text });
    } catch (error) {
        console.error("AI Generation Error:", error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json(
            { error: `Failed to generate document: ${errorMessage}` },
            { status: 500 }
        );
    }
}
