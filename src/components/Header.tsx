export default function Header() {
  return (
    <header className="mb-6 rounded-3xl bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600 p-[2px] shadow-xl">
      <div className="rounded-3xl bg-white/90 p-5 backdrop-blur-md transition-all duration-300 hover:shadow-2xl sm:p-6">
        <p className="mb-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-600">
          AI Travel Assistant
        </p>

        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
          ✈️ <span>TravelMate</span>
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
          Ask about{" "}
          <span className="font-semibold text-sky-600">flights</span>,{" "}
          <span className="font-semibold text-blue-600">hotels</span>,{" "}
          <span className="font-semibold text-indigo-600">visas</span>, travel
          budget, safety tips, weather, and destination ideas.
        </p>

        <div className="mt-4 h-[2px] w-full rounded-full bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400"></div>
      </div>
    </header>
  );
}