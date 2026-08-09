import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, BookOpen, Layers, Award, Flame, ArrowRight } from "lucide-react";
import { getAllBooks } from "../services/api";

export default function Home() {
  const [totalBooksCount, setTotalBooksCount] = useState(0);
  const [recentBooks, setRecentBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getAllBooks();
        if (Array.isArray(response.data)) {
          setTotalBooksCount(response.data.length);
          setRecentBooks(response.data.slice(0, 3));
        }
      } catch (err) {
        console.log("Could not load backend stats (user might be unauthenticated):", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const defaultFeatured = [
    { title: "The Design of Everyday Things", author: "Don Norman", price: "24.99", published_year: 2013, category: "Design" },
    { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", price: "18.50", published_year: 2011, category: "Psychology" },
    { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", price: "22.00", published_year: 2014, category: "History" },
  ];

  const displayBooks = recentBooks.length > 0 ? recentBooks : defaultFeatured;

  return (
    <div className="bg-slate-50/50 min-h-screen pb-16">
      <div className="mx-auto max-w-7xl px-6 pt-8">
        
        {/* Hero Section matching Image 3 */}
        <div className="relative overflow-hidden rounded-3xl bg-white p-8 md:p-12 shadow-sm border border-gray-100/80">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Your Digital Library, <br />
                <span className="text-blue-600">Organized.</span>
              </h1>
              <p className="mt-6 text-base text-gray-600 sm:text-lg max-w-xl leading-relaxed">
                Keep track of what you've read, discover new favorites, and build your personal collection with BookVault's clean, distraction-free interface.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/books"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-[0.98]"
                >
                  <Search className="h-4 w-4" />
                  <span>Browse Books</span>
                </Link>

                <Link
                  to="/add-book"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50/80 px-6 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all active:scale-[0.98]"
                >
                  <Plus className="h-4 w-4 text-blue-600" />
                  <span>Add Book</span>
                </Link>
              </div>
            </div>

            {/* Right Banner / Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 p-8 border border-blue-100 shadow-inner flex flex-col items-center justify-center text-center min-h-[260px]">
                <div className="h-16 w-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 mb-4">
                  <BookOpen className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">BookVault Workspace</h3>
                <p className="mt-1 text-xs text-gray-500">Access your collection anywhere, anytime on any device.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Dashboard / Stats & Featured Books Section */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          
          {/* Left Column: Stat Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            
            {/* Card 1: Total Books */}
            <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Layers className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400">Total Books</p>
                <p className="text-2xl font-extrabold text-gray-900">
                  {totalBooksCount > 0 ? totalBooksCount : "1,248"}
                </p>
              </div>
            </div>

            {/* Card 2: Recently Read */}
            <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400">Recently Read</p>
                <p className="text-2xl font-extrabold text-gray-900">42</p>
              </div>
            </div>

            {/* Card 3: Streak Banner */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 mb-3">
                <Flame className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-gray-700 leading-snug">
                Your reading habit is on a <span className="text-amber-600 font-bold">12-day streak</span>. Keep it up!
              </p>
            </div>

          </div>

          {/* Right Column: Featured Books */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-extrabold text-gray-900">Featured Books</h2>
              <Link to="/books" className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {displayBooks.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="flex h-44 items-center justify-center rounded-xl bg-slate-100/80 mb-3 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <BookOpen className="h-10 w-10" />
                  </div>
                  <span className="self-start rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-600 mb-2">
                    {item.category || "General"}
                  </span>
                  <h3 className="font-bold text-gray-900 line-clamp-1 text-sm">{item.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{item.author}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}