import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar({ cartCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-stone-900 text-stone-100 p-4 sticky top-0 z-50 border-b-4 border-amber-700">
      <div className="container mx-auto flex justify-between items-center">
        {/* LOGO: Link to Homepage */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-wider cursor-pointer font-serif"
        >
          LEATHER STEPS
        </Link>

        {/* DESKTOP MENU: Links to pages */}
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest">
          <Link href="/" className="hover:text-amber-600">
            Home
          </Link>
          <Link href="/shop" className="hover:text-amber-600">
            Shop
          </Link>
          <Link href="/about" className="hover:text-amber-600">
            About
          </Link>
          <Link href="/contact" className="hover:text-amber-600">
            Contact
          </Link>
        </div>

        {/* ICONS AREA */}
        <div className="flex items-center space-x-4">
          {/* Cart Icon Link */}
          <Link href="/cart" className="relative hover:text-amber-600">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle (Stays as a button because it doesn't navigate) */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU: Links to pages */}
      {isMenuOpen && (
        <div className="md:hidden bg-stone-800 p-4 mt-4 space-y-4 text-center">
          <Link
            href="/"
            className="block w-full py-2 hover:bg-stone-700"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/shop"
            className="block w-full py-2 hover:bg-stone-700"
            onClick={() => setIsMenuOpen(false)}
          >
            Shop
          </Link>
          <Link
            href="/about"
            className="block w-full py-2 hover:bg-stone-700"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="block w-full py-2 hover:bg-stone-700"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
