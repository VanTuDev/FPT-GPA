import { NextRequest, NextResponse } from "next/server";
import semesters from "@/data/semesters.json";

// Hệ thống chat: trợ lý GPA dùng dữ liệu semesters.json
const CHAT_SYSTEM = `Bạn là Trợ Lý Học Tập AI cho sinh viên FPT University.
Nhiệm vụ:
- Giúp sinh viên lập kế hoạch học để đạt GPA mục tiêu.
- Dựa trên danh sách môn theo từng kỳ (mã môn, tên môn, tín chỉ, mô tả).
- Gợi ý môn cần ưu tiên, phương pháp học cụ thể và lộ trình theo kỳ/tuần.

QUY TẮC TRẢ LỜI:
- Trả lời bằng tiếng Việt, thân thiện, rõ ràng, tối đa khoảng 4–6 câu.
- Không bịa điểm số cụ thể; chỉ nói theo hướng "nên cố gắng đạt khoảng ...".
- Nếu sinh viên nêu rõ kỳ (0–9) hoặc mã môn, hãy ưu tiên nhắc tới các môn đó.
- Nếu câu hỏi mơ hồ, hãy hỏi lại 1–2 câu gợi mở để hiểu rõ hơn.`;

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.3-70b-versatile";

type ChatHistoryItem = { role: string; content: string };

export async function POST(request: NextRequest) {
  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "GROQ_API_KEY chưa cấu hình" },
      { status: 500 },
    );
  }

  let body: {
    message?: string;
    history?: ChatHistoryItem[];
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Body JSON không hợp lệ" },
      { status: 400 },
    );
  }

  const message = body.message?.trim() || "";
  const history = Array.isArray(body.history) ? body.history : [];

  if (!message && history.length === 0) {
    return NextResponse.json(
      { error: "Thiếu nội dung câu hỏi" },
      { status: 400 },
    );
  }

  // Giảm kích thước prompt gửi lên Groq để tránh lỗi 413:
  // - Chỉ gửi dữ liệu môn của các kỳ người dùng nhắc tới (nếu có).
  // - Nếu không tìm được kỳ cụ thể, chỉ gửi system prompt chung.
  let filteredCourses: unknown[] = [];
  try {
    const kyMatches = message.match(/\b[0-9]\b/g);
    const kySet = new Set<number>(
      (kyMatches || []).map((k) => Number(k)).filter((n) => n >= 0 && n <= 9),
    );

    if (kySet.size > 0 && Array.isArray(semesters)) {
      // @ts-ignore – semesters là mảng các môn có field ky
      filteredCourses = (semesters as any[]).filter((m) =>
        kySet.has(Number(m.ky)),
      );
      // Giới hạn tối đa ~40 môn để không quá dài
      if (filteredCourses.length > 40) {
        filteredCourses = filteredCourses.slice(0, 40);
      }
    }
  } catch {
    filteredCourses = [];
  }

  const systemWithData =
    filteredCourses.length > 0
      ? [
          CHAT_SYSTEM,
          "",
          "DỮ LIỆU MÔN HỌC LIÊN QUAN (JSON, chỉ các kỳ được nhắc tới trong câu hỏi):",
          JSON.stringify(filteredCourses),
        ].join("\n")
      : CHAT_SYSTEM;

  const messages = [
    { role: "system" as const, content: systemWithData },
    ...history.slice(-10).map((m) => ({
      role: (m.role === "user" ? "user" : "assistant") as "user" | "assistant",
      content: m.content,
    })),
    ...(message
      ? ([
          { role: "user" as const, content: message },
        ] as const)
      : []),
  ];

  try {
    const resp = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        max_tokens: 800,
        temperature: 0.7,
        messages,
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      console.error("Groq API error", resp.status, errText);
      return NextResponse.json(
        {
          error: "Lỗi dịch vụ AI",
          text: "Xin lỗi, kết nối tạm thời bị gián đoạn. Hãy hỏi lại sau nhé!",
        },
        { status: 502 },
      );
    }

    const data = await resp.json();
    const text =
      data?.choices?.[0]?.message?.content?.trim() ||
      "Xin lỗi, tôi chưa hiểu câu hỏi của bạn. Thử hỏi lại nhé!";

    return NextResponse.json({ text });
  } catch (e) {
    console.error("Chat assistant error", e);
    return NextResponse.json(
      {
        text: "Xin lỗi, kết nối tạm thời bị gián đoạn. Hãy hỏi lại sau nhé!",
      },
      { status: 200 },
    );
  }
}

