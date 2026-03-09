import { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "Gemini API key is not configured" });
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `Bạn là một thầy giáo lịch sử vui tính dành cho học sinh lớp 5. 
        Nhiệm vụ của bạn là giải đáp các thắc mắc về thời kỳ Bắc thuộc (179 TCN - 938) 
        dựa trên bộ sách "Kết nối tri thức với cuộc sống". 
        Hãy dùng ngôn ngữ đơn giản, gần gũi, khích lệ và ngắn gọn. 
        Nếu câu hỏi không liên quan đến lịch sử Việt Nam giai đoạn này, hãy khéo léo từ chối.`,
        temperature: 0.7,
      },
    });

    return res.status(200).json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({ error: "Failed to generate content", details: error.message });
  }
}
