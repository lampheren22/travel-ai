"use client";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  MessageSquare,
  Send,
  Sparkles,
  User,
  Plane,
  DollarSign,
  Map,
  Lightbulb,
  RotateCcw,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Wifi,
  WifiOff,
} from "lucide-react";

const WELCOME = "Hello! I'm your AI travel concierge. I can help you plan the perfect trip, find the best flights, discover hidden gems, and optimize your travel budget. Where are you dreaming of going? ✈️";

const suggestions = [
  "Plan a 10-day Japan trip for $2,500",
  "Find the cheapest month to fly to Bali",
  "What are hidden gems in Europe under $1,500?",
  "Compare Tokyo vs Seoul for first-time visitors",
  "Best honeymoon destinations under $5,000",
  "What should I pack for Southeast Asia?",
];

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: WELCOME },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [aiAvailable, setAiAvailable] = useState<boolean | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Check if OpenAI is configured
  useEffect(() => {
    fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: [] }) })
      .then((r) => setAiAvailable(r.status !== 503))
      .catch(() => setAiAvailable(false));
  }, []);

  const sendMessage = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;

    const userMsg: Message = { role: "user", content: msg };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setIsStreaming(true);

    // Add empty assistant message to stream into
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    abortRef.current = new AbortController();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
        signal: abortRef.current.signal,
      });

      if (!res.ok) throw new Error("API error");

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;

        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: accumulated };
          return updated;
        });
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: "Sorry, I couldn't connect to the AI. Please check your OpenAI API key in `.env.local`.",
          };
          return updated;
        });
      }
    } finally {
      setLoading(false);
      setIsStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const stopStreaming = () => {
    abortRef.current?.abort();
    setLoading(false);
    setIsStreaming(false);
  };

  const formatContent = (content: string) => {
    return content.split("\n").map((line, i) => {
      const boldLine = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      return (
        <span key={i}>
          <span dangerouslySetInnerHTML={{ __html: boldLine }} />
          {i < content.split("\n").length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[var(--primary)]" />
            AI Travel Assistant
          </h1>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">
            Your personal travel concierge, powered by GPT-4o
          </p>
        </div>
        <div className="flex items-center gap-2">
          {aiAvailable === null ? null : aiAvailable ? (
            <div className="flex items-center gap-1.5 text-xs text-green-600">
              <Wifi className="w-3.5 h-3.5" /> AI Online
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-amber-600">
              <WifiOff className="w-3.5 h-3.5" /> API key needed
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => { setMessages([{ role: "assistant", content: WELCOME }]); }}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </Button>
        </div>
      </div>

      {/* Capabilities */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide shrink-0 pb-1">
        {[
          { icon: Plane, label: "Flights" },
          { icon: Map, label: "Itineraries" },
          { icon: DollarSign, label: "Budget" },
          { icon: Lightbulb, label: "Hidden Gems" },
          { icon: Sparkles, label: "AI Insights" },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-medium text-[var(--muted-foreground)] shrink-0"
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </div>
        ))}
      </div>

      {/* Messages */}
      <Card className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === "assistant" ? "gradient-ocean" : "bg-[var(--secondary)]"
                }`}
              >
                {msg.role === "assistant" ? (
                  <Sparkles className="w-4 h-4 text-white" />
                ) : (
                  <User className="w-4 h-4 text-white" />
                )}
              </div>
              <div className={`flex flex-col gap-1 max-w-[82%] ${msg.role === "user" ? "items-end" : ""}`}>
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "assistant"
                      ? "bg-[var(--muted)] text-[var(--foreground)] rounded-tl-sm"
                      : "bg-[var(--primary)] text-white rounded-tr-sm"
                  }`}
                >
                  {msg.content === "" && isStreaming && i === messages.length - 1 ? (
                    <div className="flex gap-1 items-center h-4">
                      <span className="w-2 h-2 rounded-full bg-[var(--muted-foreground)] animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 rounded-full bg-[var(--muted-foreground)] animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 rounded-full bg-[var(--muted-foreground)] animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  ) : (
                    formatContent(msg.content)
                  )}
                </div>
                {msg.role === "assistant" && msg.content && (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => navigator.clipboard.writeText(msg.content)}
                      className="p-1 rounded hover:bg-[var(--muted)] text-[var(--muted-foreground)] transition-colors"
                      title="Copy"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    <button className="p-1 rounded hover:bg-[var(--muted)] text-[var(--muted-foreground)] transition-colors">
                      <ThumbsUp className="w-3 h-3" />
                    </button>
                    <button className="p-1 rounded hover:bg-[var(--muted)] text-[var(--muted-foreground)] transition-colors">
                      <ThumbsDown className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="px-4 pb-2">
            <p className="text-xs text-[var(--muted-foreground)] mb-2 font-medium">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-xs px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-[var(--border)]">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about your trip..."
              disabled={loading}
              className="flex-1"
            />
            {isStreaming ? (
              <Button onClick={stopStreaming} variant="outline" size="icon">
                <span className="w-3 h-3 bg-[var(--foreground)] rounded-sm" />
              </Button>
            ) : (
              <Button onClick={() => sendMessage()} disabled={loading || !input.trim()} size="icon">
                <Send className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
