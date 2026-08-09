import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getBookById, updateBook } from "../services/api";
import { BookOpen, AlertCircle, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setFetching(true);
        const response = await getBookById(id);
        const data = response.data;
        if (data) {
          setTitle(data.title || "");
          setAuthor(data.author || "");
          setPrice(data.price !== undefined ? data.price : "");
          setPublishedYear(data.published_year || "");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load book details from database.");
      } finally {
        setFetching(false);
      }
    };

    fetchBook();
  }, [id]);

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

    try {
      setLoading(true);
      const payload = {
        title: title.trim(),
        author: author.trim(),
        price: price ? parseFloat(price) : 0,
        published_year: publishedYear ? parseInt(publishedYear, 10) : new Date().getFullYear(),
      };

      await updateBook(id, payload);
      setSuccess("Book updated successfully! Redirecting to library...");
      setTimeout(() => {
        navigate("/books");
      }, 1200);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to update book.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-2" />
        <p className="text-xs font-semibold text-gray-500">Loading book details...</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-140px)] pb-16">
      <div className="mx-auto max-w-4xl px-6 pt-8">
        
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/books"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-blue-600 mb-3 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Library
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Edit Book
          </h1>
          <p className="mt-1 text-sm font-medium text-gray-500">
            Update information for "{title}"
          </p>
        </div>

        {/* Card Form */}
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
          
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

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Author *
              </label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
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
                  value={publishedYear}
                  onChange={(e) => setPublishedYear(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <Link
                to="/books"
                className="rounded-xl border border-gray-200 bg-gray-50 px-6 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-blue-700 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Book"
                )}
              </button>
            </div>
          </form>

        </div>

      </div>
    </div>
  );
}
