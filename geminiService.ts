
export const askTutor = async (question: string) => {
  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: question }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "Thầy xin lỗi, có chút trục trặc kỹ thuật. Em thử hỏi lại nhé!";
  }
};
