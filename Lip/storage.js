export const DEFAULT_QUESTIONS = [
  {
    id: 1,
    subject: "Information Technology",
    question: "Which protocol automatically assigns IP addresses to devices on a network?",
    options: ["DNS", "DHCP", "HTTP", "ARP"],
    answer: "DHCP",
    marks: 2
  },
  {
    id: 2,
    subject: "Information Technology",
    question: "Which layer of the OSI model is responsible for logical addressing and routing?",
    options: ["Data Link Layer", "Network Layer", "Transport Layer", "Session Layer"],
    answer: "Network Layer",
    marks: 2
  },
  {
    id: 3,
    subject: "Mathematics",
    question: "If 3x + 7 = 22, what is the value of x?",
    options: ["3", "4", "5", "6"],
    answer: "5",
    marks: 2
  },
  {
    id: 4,
    subject: "General Science",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
    answer: "Mitochondria",
    marks: 2
  },
  {
    id: 5,
    subject: "Information Technology",
    question: "Which command is used to test network connectivity between two hosts?",
    options: ["ipconfig", "ping", "netstat", "tracert"],
    answer: "ping",
    marks: 2
  }
];

export const DEFAULT_STUDENTS = [
  {
    id: "SCH-2026-10482A",
    fullName: "Abebe Kebede",
    grade: "Grade 12A",
    createdAt: "2026-09-01"
  },
  {
    id: "SCH-2026-88391K",
    fullName: "Tigist Alemu",
    grade: "Grade 12A",
    createdAt: "2026-09-01"
  }
];

export function getStoredData(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function setStoredData(key, value) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}
