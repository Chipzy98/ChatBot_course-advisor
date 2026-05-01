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
    <div className="mt-4 flex gap-2 sm:gap-3">
      <input
        value={input}
        disabled={loading}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && send()}
        placeholder="Ask something..."
        className="min-w-0 flex-1 rounded-2xl border border-gray-300 px-3 py-3 text-sm text-gray-800 outline-none focus:border-green-500 sm:px-4"
      />

      <button
        onClick={send}
        disabled={loading}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-600 text-white hover:bg-green-700 disabled:bg-gray-400 sm:w-16"
      >
        <FaPaperPlane />
      </button>
    </div>
  );
}