import Link from "next/link";
import { Utensils, Mail } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="w-full px-4 sm:px-8 lg:px-16 mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand & Description */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold text-saffron-600 mb-4 hover:opacity-80 transition-opacity w-fit">
              <Utensils className="w-7 h-7" />
              RecipeCraft
            </Link>
            <p className="text-gray-500 text-sm max-w-sm mb-6 leading-relaxed">
              Your go-to community for discovering, sharing, and perfecting home-cooked meals. Bring joy to your table with recipes from around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="/" className="hover:text-saffron-500 transition-colors">Home</Link></li>
              <li><Link href="/" className="hover:text-saffron-500 transition-colors">Explore Recipes</Link></li>
              <li><Link href="/auth/login" className="hover:text-saffron-500 transition-colors">Log In</Link></li>
              <li><Link href="/auth/register" className="hover:text-saffron-500 transition-colors">Sign Up</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:gowriashokkumar91@gmail.com" className="hover:text-saffron-500 transition-colors">gowriashokkumar91@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400 text-center md:text-left">
          <p>© {currentYear} RecipeCraft. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row items-center gap-4 text-gray-500">
            <span className="sm:mr-2">Developed by Gowri Ashokkumar</span>
            <div className="flex items-center gap-5">
              <a href="https://www.instagram.com/gowri_ashokkumar24" target="_blank" rel="noopener noreferrer" className="hover:text-saffron-500 transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/916381735517" target="_blank" rel="noopener noreferrer" className="hover:text-saffron-500 transition-colors">
                <FaWhatsapp className="w-5 h-5" />
              </a>
              <a href="mailto:gowriashokkumar91@gmail.com" className="hover:text-saffron-500 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
