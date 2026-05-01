// D:\Chipzy\ESOFT LEC\CWAI_ChatBot\course-advisor-chatbotnpm\src\components\ChatMessage.tsx

import { FaRobot, FaUser } from "react-icons/fa";

type Props = {
  sender: "user" | "bot";
  text: string;
  intent?: string;
};

export default function ChatMessage({ sender, text, intent }: Props) {
  const isUser = sender === "user";

  return (
    <div className={`mb-3 flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex max-w-[88%] gap-2 rounded-2xl px-3 py-3 text-sm shadow-sm sm:max-w-[75%] sm:gap-3 sm:px-4 ${
          isUser ? "bg-green-600 text-white" : "bg-white text-gray-800"
        }`}
      >
        <div className="mt-1 shrink-0">{isUser ? <FaUser /> : <FaRobot />}</div>

        <div>
          <p className="break-words leading-relaxed">{text}</p>

          {!isUser && intent && (
            <span className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-500">
              Intent: {intent}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}