import { FaPaperPlane } from "react-icons/fa";

type Props = {
  input: string;
  setInput: (val: string) => void;
  send: () => void;
  loading: boolean;
};

export default function ChatInput({ input, setInput, send, loading }: Props) {
  return (
    <div className="sticky bottom-0 mt-4">
      <div className="flex items-center gap-2 rounded-3xl border border-blue-100 bg-white/90 p-2 shadow-xl backdrop-blur-md sm:gap-3 sm:p-3">
        <input
          value={input}
          disabled={loading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask about flights, hotels, visas, destinations..."
          className="flex-1 bg-transparent px-3 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 sm:px-4 sm:text-base"
        />

        <button
          onClick={send}
          disabled={loading || !input.trim()}
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md transition-all duration-200 hover:scale-105 hover:from-sky-600 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:h-12 sm:w-12"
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