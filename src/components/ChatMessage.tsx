// D:\Chipzy\ESOFT LEC\CWAI_ChatBot\course-advisor-chatbotnpm\src\components\ChatInput.tsx

import { FaRobot, FaUser } from "react-icons/fa";

type Props = {
  sender: "user" | "bot";
  text: string;
  intent?: string;
};

export default function ChatMessage({ sender, text, intent }: Props) {
  const isUser = sender === "user";

  return (
    <div className={`mb-4 flex ${isUser ? "justify-end" : "justify-start"}`}>
      
      <div className={`flex items-end gap-2 max-w-[85%] sm:max-w-[70%]`}>
        
        {/* Avatar (left for bot, right for user) */}
        {!isUser && (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md">
            <FaRobot size={14} />
          </div>
        )}

        {/* Message bubble */}
        <div
          className={`relative rounded-2xl px-4 py-3 text-sm shadow-md transition-all duration-200 ${
            isUser
              ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white"
              : "bg-white text-gray-800 border border-gray-100"
          }`}
        >
          {/* Bubble tail */}
          <span
            className={`absolute bottom-0 h-3 w-3 rotate-45 ${
              isUser
                ? "right-[-6px] bg-emerald-600"
                : "left-[-6px] bg-white border-l border-b border-gray-100"
            }`}
          ></span>

          <p className="break-words leading-relaxed">{text}</p>

          {/* Intent badge */}
          {!isUser && intent && (
            <span className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-500">
              {intent}
            </span>
          )}
        </div>

        {/* User avatar */}
        {isUser && (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 text-white shadow-md">
            <FaUser size={14} />
          </div>
        )}
      </div>
    </div>
  );
}