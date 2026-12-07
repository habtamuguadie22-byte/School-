"use client";
import { useState, useEffect } from "react";
import { generateUniqueStudentId } from "../../lib/idGenerator";
import {
  DEFAULT_STUDENTS,
  DEFAULT_QUESTIONS,
  getStoredData,
  setStoredData
} from "../../lib/storage";

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [students, setStudents] = useState([]);
  const [questions, setQuestions] = useState([]);

  // Student form
  const [fullName, setFullName] = useState("");
  const [grade, setGrade] = useState("Grade 12A");
  const [lastCreatedId, setLastCreatedId] = useState("");

  // Question form
  const [subject, setSubject] = useState("Information Technology");
  const [qText, setQText] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correctOpt, setCorrectOpt] = useState("A");
  const [marks, setMarks] = useState(2);

  // Exam timer setting
  const [examMinutes, setExamMinutes] = useState(15);

  useEffect(() => {
    setStudents(getStoredData("sms_students", DEFAULT_STUDENTS));
    setQuestions(getStoredData("sms_questions", DEFAULT_QUESTIONS));
    setExamMinutes(getStoredData("sms_exam_duration", 15));
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode === "admin123") {
      setAuthenticated(true);
    } else {
      alert("Invalid Admin Passcode! Default is: admin123");
    }
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    const existingIds = students.map((s) => s.id);
    const uniqueId = generateUniqueStudentId(existingIds, "SCH");
    const newStudent = {
      id: uniqueId,
      fullName: fullName.trim(),
      grade,
      createdAt: new Date().toISOString().split("T")[0]
    };
    const updated = [newStudent, ...students];
    setStudents(updated);
    setStoredData("sms_students", updated);
    setLastCreatedId(uniqueId);
    setFullName("");
  };

  const handleAddQuestion = (e) => {
    e.preventDefault();
    if (!qText.trim() || !optA || !optB || !optC || !optD) return;
    const options = [optA, optB, optC, optD];
    const answerMap = { A: optA, B: optB, C: optC, D: optD };
    const newQ = {
      id: Date.now(),
      subject,
      question: qText.trim(),
      options,
      answer: answerMap[correctOpt],
      marks: Number(marks) || 1
    };
    const updated = [...questions, newQ];
    setQuestions(updated);
    setStoredData("sms_questions", updated);
    setQText("");
    setOptA("");
    setOptB("");
    setOptC("");
    setOptD("");
    alert("Question added to exam bank!");
  };

  const handleDeleteQuestion = (id) => {
    const updated = questions.filter((q) => q.id !== id);
    setQuestions(updated);
    setStoredData("sms_questions", updated);
  };

  const handleSaveDuration = () => {
    setStoredData("sms_exam_duration", Number(examMinutes) || 15);
    alert("Exam duration updated!");
  };

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200 mt-10">
        <h2 className="text-2xl font-bold mb-2">Admin & Teacher Login</h2>
        <p className="text-sm text-slate-500 mb-4">
          Enter administrator passcode to manage students and exams. (Default: <code className="font-mono bg-slate-100 px-1">admin123</code>)
        </p>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="password"
            placeholder="Enter passcode"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2"
            required
          />
          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-2.5 rounded-lg font-semibold hover:bg-slate-800"
          >
            Unlock Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-center bg-white p-5 rounded-xl border border-slate-200 shadow-sm gap-4">
        <div>
          <h1 className="text-2xl font-bold">Admin & Teacher Control Panel</h1>
          <p className="text-sm text-slate-500">Manage Unique Student IDs, Exam Duration & Question Bank</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Exam Time (Mins):</label>
          <input
            type="number"
            min="1"
            max="180"
            value={examMinutes}
            onChange={(e) => setExamMinutes(e.target.value)}
            className="w-20 border rounded px-2 py-1"
          />
          <button
            onClick={handleSaveDuration}
            className="bg-blue-600 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Register Student */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Register New Student (Auto Unique ID)</h2>
          <form onSubmit={handleAddStudent} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Student Full Name</label>
              <input
                type="text"
                placeholder="e.g. Dawit Tadesse"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Grade / Section</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
              >
                <option>Grade 9A</option>
                <option>Grade 10A</option>
                <option>Grade 11A</option>
                <option>Grade 12A</option>
                <option>Grade 12B</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold"
            >
              Register & Generate Unique ID
            </button>
          </form>

          {lastCreatedId && (
            <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
              <p className="text-xs text-emerald-700 font-semibold uppercase">Generated Unique Student ID</p>
              <p className="text-xl font-mono font-bold text-emerald-900 mt-1">{lastCreatedId}</p>
            </div>
          )}

          <div className="mt-6">
            <h3 className="font-semibold text-sm text-slate-700 mb-2">
              Registered Students ({students.length})
            </h3>
            <div className="max-h-64 overflow-y-auto border rounded-lg">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="p-2.5">Unique ID</th>
                    <th className="p-2.5">Full Name</th>
                    <th className="p-2.5">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {students.map((s) => (
                    <tr key={s.id}>
                      <td className="p-2.5 font-mono font-semibold text-blue-700">{s.id}</td>
                      <td className="p-2.5">{s.fullName}</td>
                      <td className="p-2.5">{s.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Add Exam Question */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Add Exam Question</h2>
          <form onSubmit={handleAddQuestion} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full border rounded px-3 py-1.5 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Marks</label>
                <input
                  type="number"
                  min="1"
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  className="w-full border rounded px-3 py-1.5 text-sm"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Question Text</label>
              <textarea
                rows="2"
                value={qText}
                onChange={(e) => setQText(e.target.value)}
                className="w-full border rounded px-3 py-1.5 text-sm"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input placeholder="Option A" value={optA} onChange={(e) => setOptA(e.target.value)} className="border rounded px-2.5 py-1.5 text-sm" required />
              <input placeholder="Option B" value={optB} onChange={(e) => setOptB(e.target.value)} className="border rounded px-2.5 py-1.5 text-sm" required />
              <input placeholder="Option C" value={optC} onChange={(e) => setOptC(e.target.value)} className="border rounded px-2.5 py-1.5 text-sm" required />
              <input placeholder="Option D" value={optD} onChange={(e) => setOptD(e.target.value)} className="border rounded px-2.5 py-1.5 text-sm" required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Correct Option</label>
              <select
                value={correctOpt}
                onChange={(e) => setCorrectOpt(e.target.value)}
                className="w-full border rounded px-3 py-1.5 text-sm"
              >
                <option value="A">Option A</option>
                <option value="B">Option B</option>
                <option value="C">Option C</option>
                <option value="D">Option D</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-semibold text-sm"
            >
              Add Question to Exam
            </button>
          </form>

          <div className="mt-6">
            <h3 className="font-semibold text-sm text-slate-700 mb-2">
              Active Exam Questions ({questions.length})
            </h3>
            <div className="max-h-48 overflow-y-auto space-y-2">
              {questions.map((q, idx) => (
                <div key={q.id} className="p-2.5 border rounded-lg flex justify-between items-start gap-2 text-xs">
                  <div>
                    <span className="font-bold">{idx + 1}. [{q.subject}]</span> {q.question}
                    <div className="text-emerald-700 font-semibold mt-0.5">Answer: {q.answer} ({q.marks} pts)</div>
                  </div>
                  <button
                    onClick={() => handleDeleteQuestion(q.id)}
                    className="text-red-600 hover:underline font-medium"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
