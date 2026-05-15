import { useEffect, useRef, useState } from "react";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import { sendMessageToTravelBot } from "../api/travelBotApi";

type Message = {
  sender: "user" | "bot";
  text: string;
  intent?: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "👋 Welcome to TravelMate! I'm your AI Travel Assistant. Ask me about flights, hotels, visas, destinations, weather, safety, or travel budget.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userText = input.trim();

    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInput("");
    setLoading(true);

    try {
      const res = await sendMessageToTravelBot(userText);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.response,
          intent: res.intent,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Error connecting to TravelMate backend.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100 px-4 py-6">
      <div className="mx-auto w-full max-w-4xl">
        <header className="mb-6 rounded-3xl bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600 p-[2px] shadow-xl">
          <div className="rounded-3xl bg-white/90 p-5 backdrop-blur-md sm:p-6">
            <h1 className="flex items-center gap-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              ✈️ TravelMate
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
              Your AI travel assistant for flights, hotels, packages, visas,
              destinations, weather, safety, and budget planning.
            </p>

            <div className="mt-4 h-[2px] w-full rounded-full bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400"></div>
          </div>
        </header>

        <section className="rounded-3xl border border-gray-100 bg-white/90 p-3 shadow-xl backdrop-blur-md sm:p-5">
          <div className="flex h-[72vh] flex-col rounded-2xl bg-gray-50/80 p-3">
            <div className="mb-3 flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
              <div>
                <h2 className="text-sm font-bold text-gray-900">
                  TravelMate Chat
                </h2>
                <p className="text-xs text-gray-500">
                  Ask questions about your next trip.
                </p>
              </div>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                Online
              </span>
            </div>

            <div className="flex-1 overflow-y-auto rounded-2xl bg-gradient-to-b from-white to-gray-50 p-3">
              {messages.map((m, i) => (
                <ChatMessage
                  key={i}
                  sender={m.sender}
                  text={m.text}
                  intent={m.intent}
                />
              ))}

              {loading && (
                <div className="mb-3 flex justify-start">
                  <div className="rounded-2xl bg-white px-4 py-3 text-sm text-gray-500 shadow-sm">
                    TravelMate is typing
                    <span className="ml-1 inline-flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"></span>
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms]"></span>
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms]"></span>
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <ChatInput
              input={input}
              setInput={setInput}
              send={handleSend}
              loading={loading}
            />
          </div>
        </section>
      </div>
    </main>
  );
}