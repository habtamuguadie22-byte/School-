import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "School Management & Online Exam System",
  description: "Production-ready School Portal with Unique Student IDs & Online Examination",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="bg-slate-900 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-4">
            <Link href="/" className="text-xl font-bold tracking-tight flex items-center gap-2">
              <span className="bg-blue-600 px-2.5 py-1 rounded text-sm">SMS</span>
              <span>School Management & Exam Portal</span>
            </Link>
            <nav className="flex gap-4 text-sm font-medium">
              <Link href="/" className="hover:text-blue-400 transition">Home</Link>
              <Link href="/admin" className="hover:text-blue-400 transition">Admin & Teacher</Link>
              <Link href="/exam" className="hover:text-blue-400 transition">Take Exam</Link>
              <Link href="/results" className="hover:text-blue-400 transition">Results</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-slate-800 text-slate-400 text-center py-4 text-xs">
          School Management & Examination System &copy; {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
