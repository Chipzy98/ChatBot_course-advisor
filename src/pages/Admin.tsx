import { useEffect, useState } from "react";
import {
  getUnknownTravelQuestions,
  teachTravelBot,
  UnknownQuestion,
} from "../api/travelBotApi";

export default function Admin() {
  const [questions, setQuestions] = useState<UnknownQuestion[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [intent, setIntent] = useState("travel");
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const data = await getUnknownTravelQuestions();
      setQuestions(data);
    } catch {
      alert("Cannot load unknown travel questions.");
    } finally {
      setPageLoading(false);
    }
  };

  const refreshQuestions = async () => {
    setPageLoading(true);
    await fetchQuestions();
  };

  const handleTeach = async () => {
    if (!selectedQuestion || !answer.trim() || !intent.trim()) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      await teachTravelBot(selectedQuestion, answer, intent);

      alert("TravelMate learned successfully!");

      setSelectedQuestion("");
      setAnswer("");
      setIntent("travel");

      await refreshQuestions();
    } catch {
      alert("Failed to teach TravelMate.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100 px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* HEADER */}
        <div className="mb-6 rounded-3xl bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600 p-6 text-white shadow-xl">
          <p className="text-sm font-medium uppercase tracking-wide text-blue-100">
            TravelMate Admin Panel
          </p>

          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Teach TravelBot
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-50 sm:text-base">
            Unknown travel questions are saved here. Admin can teach TravelMate
            new answers with matching intents.
          </p>
        </div>

        {/* CARD */}
        <div className="rounded-3xl border border-gray-100 bg-white/90 p-5 shadow-xl backdrop-blur-md sm:p-7">
          {/* TOP BAR */}
          <div className="mb-6 flex flex-col gap-3 rounded-2xl bg-blue-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-gray-900">
                Unknown Travel Questions
              </h2>

              <p className="text-sm text-gray-500">
                {pageLoading
                  ? "Loading questions..."
                  : `${questions.length} question(s) waiting to be trained`}
              </p>
            </div>

            <button
              onClick={refreshQuestions}
              disabled={pageLoading || loading}
              className="rounded-xl border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Refresh
            </button>
          </div>

          {/* FORM */}
          <div className="space-y-5">
            {/* UNKNOWN QUESTION */}
            <div>
              <label className="mb-3 block text-sm font-bold text-gray-700">
                Unknown Question
              </label>

              <div className="relative">
                <select
                  value={selectedQuestion}
                  onChange={(e) => setSelectedQuestion(e.target.value)}
                  disabled={pageLoading || questions.length === 0}
                  className="
                    w-full appearance-none rounded-[8px]
                    border border-blue-100
                    bg-white
                    px-5 py-4 pr-12
                    text-sm font-medium text-gray-800
                    shadow-md outline-none transition-all duration-300

                    hover:border-blue-300
                    hover:shadow-lg

                    focus:border-blue-500
                    focus:ring-4 focus:ring-blue-100

                    disabled:cursor-not-allowed
                    disabled:bg-gray-50
                    disabled:text-gray-400
                  "
                >
                  <option value="">
                    {pageLoading
                      ? "Loading questions..."
                      : questions.length === 0
                        ? "No unknown questions"
                        : "Select unknown question"}
                  </option>

                  {questions.map((question) => (
                    <option key={question.id} value={question.question}>
                      {question.question}
                    </option>
                  ))}
                </select>

                {/* Arrow */}
                <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-blue-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              {!pageLoading && questions.length === 0 && (
                <p className="mt-2 text-sm text-blue-500">
                  🚀 Ask new travel questions in chat to train the bot.
                </p>
              )}
            </div>

            {/* ANSWER */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Correct TravelBot Answer
              </label>

              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Enter the correct TravelMate response..."
                className="
                  h-36 w-full resize-none rounded-2xl
                  border border-gray-200 bg-white p-4
                  text-sm text-gray-800 outline-none
                  transition

                  placeholder:text-gray-400
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />
            </div>

            {/* INTENT */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Intent
              </label>

              <input
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                placeholder="Example: flights, hotels, visas, budget"
                className="
                  w-full rounded-2xl
                  border border-gray-200 bg-white p-3
                  text-sm text-gray-800 outline-none
                  transition

                  placeholder:text-gray-400
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />
            </div>

            {/* BUTTON */}
            <button
              onClick={handleTeach}
              disabled={loading || pageLoading}
              className="
                w-full rounded-2xl
                bg-gradient-to-r from-sky-500 to-blue-600
                px-6 py-3
                text-sm font-bold text-white
                shadow-lg transition-all duration-300

                hover:scale-[1.01]
                hover:from-sky-600
                hover:to-blue-700

                disabled:cursor-not-allowed
                disabled:opacity-50

                sm:w-auto
              "
            >
              {loading ? "Saving..." : "Teach TravelBot"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
