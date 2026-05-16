import { useEffect, useRef, useState } from "react";
import { FaPlaneDeparture, FaUmbrellaBeach, FaGlobeAsia } from "react-icons/fa";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import { sendMessageToTravelBot } from "../api/travelBotApi";

type Message = {
  sender: "user" | "bot";
  text: string;
  intent?: string;
};

const suggestions = [
  "Best hotels in Dubai",
  "Cheap flights to Bali",
  "Visa requirements",
  "Travel budget tips",
];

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

  const handleSend = async (customText?: string) => {
    const userText = customText || input.trim();

    if (!userText || loading) return;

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
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-sky-100 via-white to-indigo-100 px-4 py-6">
      <div className="mx-auto w-full max-w-6xl">
        <section className="mb-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-700 p-6 text-white shadow-2xl sm:p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute -bottom-10 left-10 h-32 w-32 rounded-full bg-cyan-300/20 blur-2xl"></div>

            <div className="relative z-10">
              <p className="mb-3 inline-flex rounded-full bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur-md">
                AI Travel Assistant
              </p>

              <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
                Plan your next trip with{" "}
                <span className="text-cyan-200">TravelMate</span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-50 sm:text-base">
                Ask about flights, hotels, holiday packages, visas,
                destinations, weather, safety tips, and travel budget planning.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSend(item)}
                    disabled={loading}
                    className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/30 disabled:opacity-60"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-3xl bg-white/90 p-5 shadow-xl backdrop-blur-md">
              <FaPlaneDeparture className="mb-3 text-3xl text-sky-600" />
              <h3 className="font-bold text-gray-900">Flights</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get airline and booking tips.
              </p>
            </div>

            <div className="rounded-3xl bg-white/90 p-5 shadow-xl backdrop-blur-md">
              <FaUmbrellaBeach className="mb-3 text-3xl text-blue-600" />
              <h3 className="font-bold text-gray-900">Hotels & Packages</h3>
              <p className="mt-1 text-sm text-gray-500">
                Find stay and tour ideas.
              </p>
            </div>

            <div className="rounded-3xl bg-white/90 p-5 shadow-xl backdrop-blur-md">
              <FaGlobeAsia className="mb-3 text-3xl text-indigo-600" />
              <h3 className="font-bold text-gray-900">Visas & Safety</h3>
              <p className="mt-1 text-sm text-gray-500">
                Learn travel requirements.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/60 bg-white/80 p-3 shadow-2xl backdrop-blur-xl sm:p-5">
          <div className="flex h-[68vh] flex-col rounded-[1.5rem] bg-gradient-to-b from-white to-sky-50/70 p-3">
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

            <div className="flex-1 overflow-y-auto rounded-2xl bg-white/70 p-3">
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
              send={() => handleSend()}
              loading={loading}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
