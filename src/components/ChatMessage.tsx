import {
  FaUserAstronaut,
  FaPlaneDeparture,
} from "react-icons/fa";

type Props = {
  sender: "user" | "bot";
  text: string;
  intent?: string;
};

export default function ChatMessage({
  sender,
  text,
  intent,
}: Props) {
  const isUser = sender === "user";

  return (
    <div
      className={`mb-5 flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex max-w-[90%] items-end gap-2 sm:max-w-[75%]`}
      >
        {/* BOT ICON */}
        {!isUser && (
          <div
            className="
              flex h-11 w-11 shrink-0 items-center justify-center
              rounded-2xl
              bg-gradient-to-br from-sky-500 to-blue-700
              text-white shadow-lg
              ring-4 ring-blue-100
              transition-all duration-300
              hover:scale-105
              sm:h-12 sm:w-12
            "
          >
            <FaPlaneDeparture className="text-[15px] sm:text-[17px]" />
          </div>
        )}

        {/* MESSAGE */}
        <div
          className={`relative overflow-hidden rounded-3xl px-4 py-3 text-sm shadow-lg backdrop-blur-md transition-all duration-300 sm:px-5 sm:py-4 sm:text-[15px]
          ${
            isUser
              ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white"
              : "border border-white/50 bg-white/90 text-gray-800"
          }`}
        >
          {/* Glow effect */}
          <div
            className={`absolute inset-0 opacity-20 blur-2xl ${
              isUser ? "bg-blue-200" : "bg-sky-100"
            }`}
          />

          <div className="relative z-10">
            <p className="whitespace-pre-wrap break-words leading-relaxed">
              {text}
            </p>

            {/* INTENT */}
            {!isUser && intent && intent !== "unknown" && (
              <span
                className="
                  mt-3 inline-flex items-center rounded-full
                  bg-blue-50 px-3 py-1
                  text-[11px] font-semibold uppercase tracking-wide
                  text-blue-600
                "
              >
                {intent}
              </span>
            )}
          </div>
        </div>

        {/* USER ICON */}
        {isUser && (
          <div
            className="
              flex h-11 w-11 shrink-0 items-center justify-center
              rounded-2xl
              bg-gradient-to-br from-indigo-500 to-blue-700
              text-white shadow-lg
              ring-4 ring-blue-100
              transition-all duration-300
              hover:scale-105
              sm:h-12 sm:w-12
            "
          >
            <FaUserAstronaut className="text-[15px] sm:text-[17px]" />
          </div>
        )}
      </div>
    </div>
  );
}