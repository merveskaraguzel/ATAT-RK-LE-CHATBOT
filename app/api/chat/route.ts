import { NextRequest, NextResponse } from "next/server";
import { getAI, SYSTEM_PROMPT } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { messages, message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const genAI = getAI();
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash", 
      systemInstruction: SYSTEM_PROMPT 
    });

    const chat = model.startChat({
      history: messages || [],
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("API Chat Error:", error);
    return NextResponse.json(
      { error: "İletişim sırasında bir hata oluştu evladım." },
      { status: 500 }
    );
  }
}
