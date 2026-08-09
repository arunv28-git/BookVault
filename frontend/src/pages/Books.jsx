import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllBooks, deleteBook } from "../services/api";
import BookCard from "../components/BookCard";
import { Search, Plus, Filter, X, Loader2, BookOpen, AlertCircle } from "lucide-react";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [deleteBookTitle, setDeleteBookTitle] = useState("");

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getAllBooks();
      setBooks(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        setError("Please login to view and manage your book collection.");
      } else {
        setError("Could not load books from backend database.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDeleteRequest = (id, title) => {
    setDeleteConfirmId(id);
    setDeleteBookTitle(title);
  };

  const confirmDelete = async () => {
    if (!deleteConfirmId) return;
    try {
      await deleteBook(deleteConfirmId);
      setBooks((prev) => prev.filter((b) => b.id !== deleteConfirmId));
      setDeleteConfirmId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to delete book.");
    }
  };

  // Extract unique authors for filter
  const authorsList = Array.from(new Set(books.map((b) => b.author).filter(Boolean)));

  // Filter books based on search query & author selection
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAuthor = selectedAuthor ? book.author === selectedAuthor : true;
    return matchesSearch && matchesAuthor;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedAuthor("");
  };

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-140px)] pb-16">
      <div className="mx-auto max-w-7xl px-6 pt-6">
        
        {/* Top Search & Actions Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search books by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50/80 pl-10 pr-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <Link
              to="/add-book"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>Add Book</span>
            </Link>
          </div>
        </div>

        {/* Layout Grid matching Image 2 */}
        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* Left Sidebar Filters */}
          <div className="lg:col-span-3 space-y-6">
            <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  <Filter className="h-4 w-4 text-blue-600" />
                  Filters
                </h3>
                {(searchQuery || selectedAuthor) && (
                  <button
                    onClick={clearFilters}
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Author Filter */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                  Authors
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  <button
                    type="button"
                    onClick={() => setSelectedAuthor("")}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      !selectedAuthor
                        ? "bg-blue-50 text-blue-600 font-bold"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All Authors
                  </button>
                  {authorsList.map((author) => (
                    <button
                      key={author}
                      type="button"
                      onClick={() => setSelectedAuthor(author === selectedAuthor ? "" : author)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedAuthor === author
                          ? "bg-blue-50 text-blue-600 font-bold"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {author}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Books Grid & Active Filters */}
          <div className="lg:col-span-9">
            
            {/* Active Filters Tag Bar */}
            {(searchQuery || selectedAuthor) && (
              <div className="flex items-center gap-2 mb-6 flex-wrap">
                <span className="text-xs font-medium text-gray-500">Active Filters:</span>
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-100">
                    Search: "{searchQuery}"
                    <X
                      className="h-3 w-3 cursor-pointer hover:text-blue-900"
                      onClick={() => setSearchQuery("")}
                    />
                  </span>
                )}
                {selectedAuthor && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-100">
                    Author: {selectedAuthor}
                    <X
                      className="h-3 w-3 cursor-pointer hover:text-blue-900"
                      onClick={() => setSelectedAuthor("")}
                    />
                  </span>
                )}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="rounded-2xl bg-amber-50 p-6 text-center border border-amber-200 mb-6">
                <AlertCircle className="mx-auto h-8 w-8 text-amber-600 mb-2" />
                <p className="text-sm font-semibold text-amber-800">{error}</p>
                {error.includes("login") && (
                  <Link
                    to="/login"
                    className="mt-3 inline-block rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-amber-700"
                  >
                    Go to Login
                  </Link>
                )}
              </div>
            )}

            {/* Loading State */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-3" />
                <p className="text-sm font-medium text-gray-500">Loading your library...</p>
              </div>
            ) : filteredBooks.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredBooks.map((book) => (
                  <BookCard key={book.id} book={book} onDelete={handleDeleteRequest} />
                ))}
              </div>
            ) : (
              !error && (
                <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                  <h3 className="text-base font-bold text-gray-800">No books found</h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                    {searchQuery || selectedAuthor
                      ? "No books matched your active search or filter criteria."
                      : "Your library is currently empty. Start building your vault now!"}
                  </p>
                  <Link
                    to="/add-book"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add First Book</span>
                  </Link>
                </div>
              )
            )}
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-150">
              <h3 className="text-lg font-bold text-gray-900">Delete Book</h3>
              <p className="text-sm text-gray-600 mt-2">
                Are you sure you want to delete <span className="font-semibold text-gray-900">"{deleteBookTitle}"</span>? This action cannot be undone.
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteConfirmId(null)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
