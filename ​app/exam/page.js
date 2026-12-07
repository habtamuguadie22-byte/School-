"use client";
import { useState, useEffect, useCallback } from "react";
import {
  DEFAULT_STUDENTS,
  DEFAULT_QUESTIONS,
  getStoredData,
  setStoredData
} from "../../lib/storage";

export default function ExamPortalPage() {
  const [studentIdInput, setStudentIdInput] = useState("");
  const [activeStudent, setActiveStudent] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [submittedResult, setSubmittedResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setQuestions(getStoredData("sms_questions", DEFAULT_QUESTIONS));
    const mins = getStoredData("sms_exam_duration", 15);
    setTimeLeft(mins * 60);
  }, []);

  const handleStartExam = (e) => {
    e.preventDefault();
    setError("");
    const cleanId = studentIdInput.trim().toUpperCase();
    const students = getStoredData("sms_students", DEFAULT_STUDENTS);
    const foundStudent = students.find((s) => s.id === cleanId);

    if (!foundStudent) {
      setError("Invalid Unique Student ID. Please check with your school administrator.");
      return;
    }

    const existingResults = getStoredData("sms_results", []);
    const alreadyTaken = existingResults.find((r) => r.studentId === cleanId);
    if (alreadyTaken) {
      setError(`Student ID ${cleanId} has already completed this examination.`);
      return;
    }

    setActiveStudent(foundStudent);
  };

  const handleSubmitExam = useCallback(() => {
    if (!activeStudent || submittedResult) return;

    let earnedMarks = 0;
    let totalMarks = 0;

    questions.forEach((q) => {
      totalMarks += q.marks;
      if (answers[q.id] === q.answer) {
        earnedMarks += q.marks;
      }
    });

    const percentage = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;
    const record = {
      studentId: activeStudent.id,
      studentName: activeStudent.fullName,
      grade: activeStudent.grade,
      score: earnedMarks,
      totalMarks,
      percentage,
      submittedAt: new Date().toLocaleString()
    };

    const existingResults = getStoredData("sms_results", []);
    setStoredData("sms_results", [record, ...existingResults]);
    setSubmittedResult(record);
  }, [activeStudent, answers, questions, submittedResult]);

  useEffect(() => {
    if (!activeStudent || submittedResult) return;
    if (timeLeft <= 0) {
      handleSubmitExam();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [activeStudent, timeLeft, submittedResult, handleSubmitExam]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  if (!activeStudent) {
    return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mt-8">
        <h1 className="text-2xl font-bold mb-2">Online Exam Verification</h1>
        <p className="text-sm text-slate-600 mb-5">
          Enter your assigned <strong>Unique Student ID</strong> to start your examination.
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleStartExam} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Unique Student ID</label>
            <input
              type="text"
              placeholder="e.g. SCH-2026-10482A"
              value={studentIdInput}
              onChange={(e) => setStudentIdInput(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-mono uppercase"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold transition"
          >
            Verify ID & Start Exam
          </button>
        </form>
        <p className="text-xs text-slate-400 mt-4">
          Demo Student IDs: <span className="font-mono">SCH-2026-10482A</span> or <span className="font-mono">SCH-2026-88391K</span>
        </p>
      </div>
    );
  }

  if (submittedResult) {
    return (
      <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center mt-8">
        <div className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase mb-3">
          Examination Completed
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-1">{submittedResult.studentName}</h2>
        <p className="font-mono text-sm text-blue-600 font-semibold mb-6">{submittedResult.studentId}</p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-6">
          <div className="text-4xl font-extrabold text-slate-900">
            {submittedResult.score} / {submittedResult.totalMarks}
          </div>
          <div className="text-sm font-medium text-slate-600 mt-1">
            Percentage Score: <strong>{submittedResult.percentage}%</strong>
          </div>
        </div>

        <p className="text-xs text-slate-500">Submitted on {submittedResult.submittedAt}</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="sticky top-2 z-10 bg-slate-900 text-white p-4 rounded-xl shadow-md flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="font-bold">{activeStudent.fullName} ({activeStudent.grade})</div>
          <div className="text-xs font-mono text-blue-300">ID: {activeStudent.id}</div>
        </div>
        <div className={`px-4 py-1.5 rounded-lg font-mono font-bold text-lg ${timeLeft < 60 ? "bg-red-600 animate-pulse" : "bg-amber-500 text-slate-950"}`}>
          Time Left: {formatTime(timeLeft)}
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q, index) => (
          <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start gap-2 mb-3">
              <h3 className="font-semibold text-slate-900">
                {index + 1}. {q.question}
              </h3>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded font-medium shrink-0">
                {q.marks} Marks
              </span>
            </div>
            <div className="space-y-2">
              {q.options.map((opt) => (
                <label
                  key={opt}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                    answers[q.id] === opt
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value={opt}
                    checked={answers[q.id] === opt}
                    onChange={() => setAnswers({ ...answers, [q.id]: opt })}
                    className="accent-blue-600"
                  />
                  <span className="text-sm">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmitExam}
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-bold text-lg shadow-sm transition"
      >
        Submit Final Exam
      </button>
    </div>
  );
}
