// D:\Chipzy\ESOFT LEC\CWAI_ChatBot\course-advisor-chatbotnpm\src\components\Header.tsx

export default function Header() {
  return (
    <header className="mb-6 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[2px] shadow-xl">
      
      <div className="rounded-3xl bg-white/90 backdrop-blur-md p-5 sm:p-6 transition-all duration-300 hover:shadow-2xl">
        
        <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl flex items-center gap-2">
          🎓 <span>Travel Mate</span>
        </h1>

        <p className="mt-2 text-sm text-gray-600 sm:text-base leading-relaxed">
          Ask about <span className="font-semibold text-indigo-600">courses</span>, 
          <span className="font-semibold text-purple-600"> fees</span>, 
          <span className="font-semibold text-pink-600"> duration</span>, 
          entry requirements, and contact details.
        </p>

        {/* Optional divider */}
        <div className="mt-4 h-[2px] w-full bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 rounded-full"></div>

      </div>
    </header>
  );
}