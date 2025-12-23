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

        let prompt = "";

        switch (action) {
            case "grammar":
                prompt = `Fix grammar and spelling in the following text. Maintain the original meaning and tone.\n\nProvide ONLY the corrected text. Do not include any introductory text, explanations, or quotes.\n\nText: "${text}"`;
                break;
            case "concise":
                prompt = `Make the following text more concise without losing key information.\n\nProvide ONLY the concise text. Do not include any introductory text, explanations, or quotes.\n\nText: "${text}"`;
                break;
            case "elaborate":
                prompt = `Elaborate on the following text, adding more professional detail and context.\n\nProvide ONLY the elaborated text. Do not include any introductory text, explanations, or quotes.\n\nText: "${text}"`;
                break;
            case "rephrase":
                prompt = `Rephrase the following text to sound more professional/different.\n\nProvide ONLY the rephrased text. Do not include any introductory text, explanations, or quotes.\n\nText: "${text}"`;
                break;
            case "legal_tone":
                prompt = `Rewrite the following text in a formal legal tone.\n\nProvide ONLY the rewritten text. Do not include any introductory text, explanations, or quotes.\n\nText: "${text}"`;
                break;
            case "plain_tone":
                prompt = `Rewrite the following text in plain English, easy to understand.\n\nProvide ONLY the rewritten text. Do not include any introductory text, explanations, or quotes.\n\nText: "${text}"`;
                break;
            case "translate":
                prompt = `Translate the following text to ${instruction}. Provide ONLY the direct translation. Do not include any introductory text, explanations, or quotes.\n\nText: "${text}"`;
                break;
            default: // Custom instruction
                prompt = `${instruction}\n\nProvide ONLY the result. Do not include any introductory text, explanations, or quotes.\n\nText: "${text}"`;
        }

        const completion = await groq.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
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
