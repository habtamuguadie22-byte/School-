"use client";
import { useState, useEffect } from "react";
import { getStoredData } from "../../lib/storage";

export default function ResultsPage() {
  const [results, setResults] = useState([]);
  const [searchId, setSearchId] = useState("");

  useEffect(() => {
    setResults(getStoredData("sms_results", []));
  }, []);

  const filtered = results.filter(
    (r) =>
      r.studentId.toLowerCase().includes(searchId.toLowerCase()) ||
      r.studentName.toLowerCase().includes(searchId.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Examination Results Ledger</h1>
          <p className="text-sm text-slate-500">Search by Unique Student ID or Student Name</p>
        </div>
        <input
          type="text"
          placeholder="Search Unique ID (e.g. SCH-2026...)"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm w-64"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-slate-500 text-sm">
          No exam results recorded yet. Complete an exam in the Student Portal to see results here.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="p-3 border-b">Unique Student ID</th>
                <th className="p-3 border-b">Full Name</th>
                <th className="p-3 border-b">Grade</th>
                <th className="p-3 border-b">Score</th>
                <th className="p-3 border-b">Percentage</th>
                <th className="p-3 border-b">Submitted At</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((r, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-bold text-blue-700">{r.studentId}</td>
                  <td className="p-3 font-medium">{r.studentName}</td>
                  <td className="p-3">{r.grade}</td>
                  <td className="p-3 font-semibold">{r.score} / {r.totalMarks}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      r.percentage >= 50 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}>
                      {r.percentage}%
                    </span>
                  </td>
                  <td className="p-3 text-slate-500 text-xs">{r.submittedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
