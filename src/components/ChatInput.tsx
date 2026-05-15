// D:\Chipzy\ESOFT LEC\CWAI_ChatBot\course-advisor-chatbotnpm\src\components\ChatInput.tsx
import { FaPaperPlane } from "react-icons/fa";

type Props = {
  input: string;
  setInput: (val: string) => void;
  send: () => void;
  loading: boolean;
};

export default function ChatInput({ input, setInput, send, loading }: Props) {
  return (
    <div className="mt-4 sticky bottom-0">
      
      <div className="flex items-center gap-2 rounded-3xl border border-gray-200 bg-white p-2 shadow-lg backdrop-blur-md sm:gap-3 sm:p-3">
        
        {/* Input */}
        <input
          value={input}
          disabled={loading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask about courses, fees, duration..."
          className="flex-1 bg-transparent px-3 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 sm:px-4 sm:text-base"
        />

        {/* Send Button */}
        <button
          onClick={send}
          disabled={loading || !input.trim()}
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md transition-all duration-200 hover:scale-105 hover:from-green-600 hover:to-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 sm:h-12 sm:w-12"
        >
          {loading ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
          ) : (
            <FaPaperPlane size={14} />
          )}
        </button>
      </div>
    </div>
  );
}