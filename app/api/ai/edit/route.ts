import Groq from "groq-sdk";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { text, action, instruction } = await req.json();

        const apiKey = process.env.GROQ_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: "GROQ_API_KEY is not configured" },
                { status: 500 }
            );
        }

        const groq = new Groq({ apiKey });

        const systemInstruction = `You are an expert AI editor and professional writer.
        Your task is to rewrite, edit, or translate the user's text according to the specific instruction.
        
        CRITICAL RULES:
        1. Output ONLY the modified text.
        2. Do NOT include any introductory phrases like "Here is the corrected text:".
        3. Do NOT include any explanations, quotes, or markdown code blocks.
        4. Maintain the original meaning unless asked to change it (e.g. "elaborate").
        5. Return raw text primarily.`;

        let userPrompt = "";

        switch (action) {
            case "grammar":
                userPrompt = `Fix grammar and spelling in this text:\n\n"${text}"`;
                break;
            case "concise":
                userPrompt = `Make this text more concise without losing key info:\n\n"${text}"`;
                break;
            case "elaborate":
                userPrompt = `Elaborate on this text, adding professional detail:\n\n"${text}"`;
                break;
            case "rephrase":
                userPrompt = `Rephrase this text to sound more professional:\n\n"${text}"`;
                break;
            case "legal_tone":
                userPrompt = `Rewrite this text in a formal legal tone:\n\n"${text}"`;
                break;
            case "plain_tone":
                userPrompt = `Rewrite this text in plain English:\n\n"${text}"`;
                break;
            case "translate":
                userPrompt = `Translate this text to ${instruction}:\n\n"${text}"`;
                break;
            default: // Custom instruction
                userPrompt = `${instruction}:\n\n"${text}"`;
        }

        const completion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemInstruction },
                { role: "user", content: userPrompt }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.3,
        });

        const modifiedText = completion.choices[0]?.message?.content || text;

        return NextResponse.json({ text: modifiedText });
    } catch (error) {
        console.error("AI Edit Error:", error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json(
            { error: `Failed to process text: ${errorMessage}` },
            { status: 500 }
        );
    }
}
