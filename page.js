import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-3">
          Welcome to the School Management & Online Exam System
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto mb-6">
          Register students with collision-free Unique Student IDs, manage exam questions, conduct timed online examinations, and view instant automated results.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/exam"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-sm transition"
          >
            Student Exam Portal
          </Link>
          <Link
            href="/admin"
            className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold shadow-sm transition"
          >
            Admin & Teacher Dashboard
          </Link>
          <Link
            href="/results"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold shadow-sm transition"
          >
            View Exam Results
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="text-blue-600 font-bold text-lg mb-2">1. Unique Student IDs</div>
          <p className="text-sm text-slate-600">
            Every registered student automatically receives a non-repeating ID (e.g., <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">SCH-2026-84921M</code>) required to unlock exams.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="text-emerald-600 font-bold text-lg mb-2">2. Timed Online Exams</div>
          <p className="text-sm text-slate-600">
            Built-in countdown timer automatically submits the exam when time expires and prevents duplicate attempts by the same Student ID.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="text-purple-600 font-bold text-lg mb-2">3. Instant Grading</div>
          <p className="text-sm text-slate-600">
            Scores and percentages are calculated immediately upon submission and recorded in the central results ledger.
          </p>
        </div>
      </div>
    </div>
  );
}
