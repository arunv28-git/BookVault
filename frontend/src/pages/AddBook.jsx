import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { addBook } from "../services/api";
import { BookOpen, Upload, AlertCircle, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";

export default function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    if (!author.trim()) {
      setError("Author is required.");
      return;
    }
    if (price !== "" && Number(price) < 0) {
      setError("Price cannot be negative.");
      return;
    }

    try {
      setLoading(true);
      // Backend expects: { title, author, price, published_year }
      const payload = {
        title: title.trim(),
        author: author.trim(),
        price: price ? parseFloat(price) : 0,
        published_year: publishedYear ? parseInt(publishedYear, 10) : new Date().getFullYear(),
      };

      await addBook(payload);
      setSuccess("Book added successfully! Redirecting to library...");
      setTimeout(() => {
        navigate("/books");
      }, 1200);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        setError("Your session expired or you are not logged in. Please log in first.");
      } else {
        setError(err.response?.data?.message || "Failed to add book to database.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-140px)] pb-16">
      <div className="mx-auto max-w-5xl px-6 pt-8">
        
        {/* Header matching Image 4 */}
        <div className="mb-8">
          <Link
            to="/books"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-blue-600 mb-3 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Library
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Add New Book
          </h1>
          <p className="mt-1 text-sm font-medium text-gray-500">
            Enter the details of the book you want to add to your library.
          </p>
        </div>

        {/* Form Container Card matching Image 4 */}
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
          
          {/* Notifications */}
          {error && (
            <div className="mb-6 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-xs font-semibold text-red-600 border border-red-100">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-6 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-xs font-semibold text-emerald-600 border border-emerald-100">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-8 md:grid-cols-12">
            
            {/* Left Column: Book Cover Placeholder / Dropzone */}
            <div className="md:col-span-4 flex flex-col items-center justify-center">
              <div className="relative flex h-80 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/70 p-6 text-center transition-all hover:bg-gray-100/60">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-gray-400 shadow-sm mb-3">
                  <Upload className="h-6 w-6 text-blue-600" />
                </div>
                <p className="text-sm font-bold text-gray-700">Upload Cover</p>
                <p className="mt-2 text-[11px] text-gray-400">
                  Recommended size: 800x1200px (JPG or PNG)
                </p>
              </div>
            </div>

            {/* Right Column: Form Inputs matching Backend Fields */}
            <div className="md:col-span-8 space-y-5">
              
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. The Great Gatsby"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                />
              </div>

              {/* Author */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Author *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. F. Scott Fitzgerald"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                />
              </div>

              {/* Price & Published Year Grid */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="e.g. 19.99"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Published Year
                  </label>
                  <input
                    type="number"
                    min="1000"
                    max="2099"
                    placeholder="e.g. 1925"
                    value={publishedYear}
                    onChange={(e) => setPublishedYear(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <Link
                  to="/books"
                  className="rounded-xl border border-gray-200 bg-gray-50 px-6 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-[0.98] transition-all disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Book"
                  )}
                </button>
              </div>

            </div>

          </form>

        </div>

      </div>
    </div>
  );
}
