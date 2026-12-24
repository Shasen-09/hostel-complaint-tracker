import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-12 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-md p-10 md:p-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
          Hostel Complaint Tracker
        </h1>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10">
          Report room issues, track repair status in real time, and stay updated
          until your request is resolved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <Link
            to="/login"
            className="w-full py-3.5 px-6 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="w-full py-3.5 px-6 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}

export default HomePage;