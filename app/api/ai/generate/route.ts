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
      
      Goal: Generate a high-quality ${category} document of type "${templateId}".
      
      Language: ${language}
      
      User Context & Details:
      ${JSON.stringify(details, null, 2)}
      
      Formatting Guidelines:
      - **Output Format**: Generate the document in **Semantic HTML**.
      - **Title**: Use an \`<h1>\` tag for the main document title.
      - **Sections**: Use \`<h2>\` for major sections and \`<h3>\` for subsections.
      - **Paragraphs**: Wrap ALL body text in \`<p>\` tags. Do NOT use plain newlines.
      - **Emphasis**: Use \`<strong>\` for bold text and \`<em>\` for italics.
      - **Lists**: Use \`<ul>\` combined with \`<li>\` for unordered lists, and \`<ol>\` with \`<li>\` for ordered lists/clauses.
      - **No Markdown**: Do NOT use markdown syntax (#, *, -). Use only HTML tags.
      - **No Code Blocks**: Do NOT wrap the output in markdown code blocks (\`\`\`). Return raw HTML string.
      - **Structure**: Ensure valid HTML structure (no mismatched tags).
      
      Content Instructions:
      - Adopt a tone strictly appropriate for a ${category} document (e.g., formal, precise, authoritative).
      - Draft a complete, ready-to-use document.
      - Intelligently fill in standard clauses, legal boilerplate, or standard practices relevant to this document type.
      - If specific details are missing, use standard legal phrasing or clear placeholders (e.g., <strong>[Date]</strong>, <strong>[Name]</strong>) only if absolutely necessary.
      - STRICTLY output ONLY the HTML document content. No \`<html>\` or \`<body>\` tags wrapper needed, just the inner content elements. No introductory text.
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
