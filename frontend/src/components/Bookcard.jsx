import { BookOpen, Edit2, Trash2, Calendar, Tag } from "lucide-react";
import { Link } from "react-router-dom";

export default function BookCard({ book, onDelete }) {
  // Pre-configured elegant gradients for covers if no external image exists
  const coverGradients = [
    "from-slate-800 to-slate-900 text-slate-100",
    "from-blue-600 to-indigo-800 text-white",
    "from-emerald-700 to-teal-900 text-emerald-50",
    "from-amber-700 to-orange-900 text-amber-50",
    "from-purple-700 to-indigo-900 text-purple-50",
    "from-rose-700 to-red-900 text-rose-50"
  ];

  // Pick deterministic cover style based on book ID or Title hash
  const gradientIndex = (book?.id || book?.title?.length || 0) % coverGradients.length;
  const coverStyle = coverGradients[gradientIndex];

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-gray-200">
      
      {/* Book Cover Area */}
      <div className={`relative flex h-60 w-full flex-col justify-between p-5 bg-gradient-to-br ${coverStyle} overflow-hidden`}>
        <div className="flex justify-between items-start z-10">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-md">
            <Tag className="h-3 w-3" />
            ${book?.price !== undefined ? Number(book.price).toFixed(2) : "19.99"}
          </span>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 opacity-90 transition-opacity group-hover:opacity-100 z-10">
            {book?.id && (
              <>
                <Link
                  to={`/edit-book/${book.id}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur-md text-white transition-colors hover:bg-white hover:text-blue-600"
                  title="Edit Book"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => onDelete && onDelete(book.id, book.title)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur-md text-white transition-colors hover:bg-red-600 hover:text-white"
                  title="Delete Book"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Cover Typography */}
        <div className="my-auto text-center z-10">
          <BookOpen className="mx-auto h-10 w-10 opacity-70 mb-2" />
          <h4 className="line-clamp-2 text-lg font-black tracking-tight leading-snug">
            {book?.title}
          </h4>
        </div>

        <div className="flex items-center justify-between text-[11px] opacity-80 z-10">
          <span className="truncate max-w-[120px] font-medium">{book?.author}</span>
          {book?.published_year && (
            <span className="inline-flex items-center gap-1 font-semibold">
              <Calendar className="h-3 w-3" />
              {book.published_year}
            </span>
          )}
        </div>

        {/* Decorative ambient background element */}
        <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-white/10 blur-xl" />
      </div>

      {/* Book Info Footer */}
      <div className="flex flex-col p-4 bg-white">
        <h3 className="line-clamp-1 font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
          {book?.title}
        </h3>
        <p className="text-xs font-medium text-gray-500 mt-0.5">
          {book?.author}
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-xs">
          <span className="rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-blue-600">
            Book
          </span>
          <span className="font-semibold text-gray-700">
            ${book?.price !== undefined ? Number(book.price).toFixed(2) : "0.00"}
          </span>
        </div>
      </div>
    </div>
  );
}
