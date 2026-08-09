import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200/80 bg-white py-8 mt-auto">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
            <BookOpen className="h-4 w-4" />
          </div>
          <span className="text-lg font-bold text-gray-900">
            Book<span className="text-blue-600">Vault</span>
          </span>
        </Link>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-gray-500">
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Help Center</a>
          <a href="#" className="hover:text-blue-600 transition-colors">About Us</a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-400">
          &copy; {new Date().getFullYear()} BookVault. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
