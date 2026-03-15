"use client";

import { useState } from "react";
import { Calculator, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface ChatMessage {
  id: number;
  from: "user" | "ai";
  text: string;
}

export default function ChatAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      from: "ai",
      text:
        "Xin chào, mình là Chat AI của hệ thống GPA FPT University. Bạn có thể hỏi về lộ trình học cho từng kỳ, cách đặt mục tiêu GPA hoặc cách học hiệu quả cho một môn cụ thể.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    const content = input.trim();
    if (!content || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      from: "user",
      text: content,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const historyPayload = [...messages, userMsg].map((m) => ({
        role: m.from === "user" ? "user" : "assistant",
        content: m.text,
      }));

      const res = await fetch("/api/chat-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content, history: historyPayload }),
      });

      const data = await res.json();
      const aiText: string =
        typeof data.text === "string"
          ? data.text
          : "Xin lỗi, hiện tại mình chưa trả lời được câu hỏi này.";

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: "ai",
          text: aiText,
        },
      ]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: "ai",
          text: "Có lỗi kết nối tới Chat AI, bạn thử lại sau nhé.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="space-y-6 fade-in max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Chat AI – Trợ lý học tập</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Hỏi lộ trình học, cách đạt GPA mục tiêu và phương pháp học phù hợp với bạn.
        </p>
      </div>

      <Card className="border-0 shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Trò chuyện với trợ lý GPA
          </CardTitle>
          <CardDescription className="text-xs">
            Chat AI sử dụng dữ liệu môn học theo từng kỳ để gợi ý chiến lược học tập và cách đạt điểm cao.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="h-72 max-h-[320px] overflow-y-auto rounded-lg border bg-white px-3 py-2 space-y-2 text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-1.5 whitespace-pre-line ${
                    m.from === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-end gap-2 pt-1">
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground mb-1 block">
                Nhập câu hỏi của bạn
              </Label>
              <textarea
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="VD: Em đang ở Kỳ 3, GPA 2.8 và muốn lên 3.2 trong 2 kỳ tới, nên tập trung môn nào trước?"
                className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <Button
              className="h-10 mt-4 whitespace-nowrap"
              onClick={handleSend}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Calculator className="w-4 h-4 mr-2 animate-spin" />
                  Đang trả lời...
                </>
              ) : (
                <>
                  <Calculator className="w-4 h-4 mr-2" />
                  Gửi
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

