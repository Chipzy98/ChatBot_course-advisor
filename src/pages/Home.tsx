// D:\Chipzy\ESOFT LEC\CWAI_ChatBot\course-advisor-chatbotnpm\src\pages\Home.tsx

import { useState } from "react";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import Header from "../components/Header";
import { sendMessageToBot } from "../api/chatbotApi";

type Message = {
  sender: "user" | "bot";
  text: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hello! I am your AI Course Advisor 🤖. Ask me about courses!",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userText = input;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userText },
    ]);

    setInput("");
    setLoading(true);

    try {
      const res = await sendMessageToBot(userText);

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: res.response },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error connecting to backend." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4 flex items-center justify-center">
      <div className="w-full max-w-3xl">
        <Header />

        <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col h-[70vh]">
          <div className="flex-1 overflow-y-auto bg-gray-50 rounded-xl p-3">
            {messages.map((m, i) => (
              <ChatMessage key={i} sender={m.sender} text={m.text} />
            ))}

            {loading && (
              <p className="text-sm text-gray-500">Bot is typing...</p>
            )}
          </div>

          <ChatInput
            input={input}
            setInput={setInput}
            send={handleSend}
            loading={loading}
          />
        </div>
      </div>
    </main>
  );
}