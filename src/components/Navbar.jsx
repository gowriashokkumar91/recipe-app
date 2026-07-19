// components/layout/Navbar.jsx
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Utensils } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm transition-all duration-300">
      <div className="w-full px-4 sm:px-8 lg:px-16 mx-auto py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold text-saffron-600 hover:opacity-80 transition-opacity">
          <Utensils className="w-8 h-8" />
          RecipeCraft
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
        </div>

        {/* Auth buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">Hi, <strong className="text-gray-700">{user.name}</strong></span>
              <button onClick={handleLogout} className="btn-secondary text-sm py-2 px-4">
                Log out
              </button>
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="btn-secondary text-sm py-2 px-4">Log in</Link>
              <Link href="/auth/register" className="btn-primary text-sm py-2 px-4">Sign up</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-gray-500 hover:text-saffron-600" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4 text-sm font-medium text-gray-600">


          {user ? (
            <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="text-left text-red-500">Log out</button>
          ) : (
            <>
              <Link href="/auth/login" onClick={() => setMenuOpen(false)}>Log in</Link>
              <Link href="/auth/register" onClick={() => setMenuOpen(false)}>Sign up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}