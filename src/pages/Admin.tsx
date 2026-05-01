// D:\Chipzy\ESOFT LEC\CWAI_ChatBot\course-advisor-chatbotnpm\src\pages\Admin.tsx
import { useEffect, useState } from "react";
import {
  getUnknownQuestions,
  teachBot,
  UnknownQuestion,
} from "../api/chatbotApi";

export default function Admin() {
  const [questions, setQuestions] = useState<UnknownQuestion[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [intent, setIntent] = useState("course");
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const data = await getUnknownQuestions();
        setQuestions(data);
      } catch {
        alert("Cannot load unknown questions. Please check backend.");
      } finally {
        setPageLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const refreshQuestions = async () => {
    try {
      const data = await getUnknownQuestions();
      setQuestions(data);
    } catch {
      alert("Cannot load unknown questions. Please check backend.");
    }
  };

  const handleTeach = async () => {
    if (!selectedQuestion || !answer || !intent) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      await teachBot(selectedQuestion, answer, intent);

      alert("Bot learned successfully!");

      setSelectedQuestion("");
      setAnswer("");
      setIntent("course");

      await refreshQuestions();
    } catch {
      alert("Failed to teach bot. Please check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-4 sm:px-6">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-5 shadow sm:p-6">
        <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Teach Bot
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          This page shows the learning feature. Unknown questions are saved, and
          the admin can teach the bot new answers.
        </p>

        <div className="mt-6">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Unknown Question
          </label>

          <select
            value={selectedQuestion}
            onChange={(e) => setSelectedQuestion(e.target.value)}
            className="w-full rounded-xl border border-gray-300 p-3 text-sm outline-none focus:border-green-500"
            disabled={pageLoading}
          >
            <option value="">
              {pageLoading ? "Loading questions..." : "Select a question"}
            </option>

            {questions.map((question) => (
              <option key={question.id} value={question.question}>
                {question.question}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Correct Answer
          </label>

          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Enter correct answer"
            className="h-32 w-full rounded-xl border border-gray-300 p-3 text-sm outline-none focus:border-green-500"
          />
        </div>

        <div className="mt-4">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Intent
          </label>

          <input
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            placeholder="Example: course, fee, duration"
            className="w-full rounded-xl border border-gray-300 p-3 text-sm outline-none focus:border-green-500"
          />
        </div>

        <button
          onClick={handleTeach}
          disabled={loading || pageLoading}
          className="mt-5 w-full rounded-xl bg-green-600 px-6 py-3 text-white hover:bg-green-700 disabled:bg-gray-400 sm:w-auto"
        >
          {loading ? "Saving..." : "Teach Bot"}
        </button>
      </div>
    </main>
  );
}