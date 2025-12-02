import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 py-12 mt-auto">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
        {/* Brand Section */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">LEATHER STEPS</h3>
          <p className="text-sm">
            Handcrafted leather footwear for the modern individual. Quality,
            durability, and style in every step.
          </p>
        </div>

        {/* Links Section - Updated to use Next.js Link */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
          <div className="flex flex-col space-y-2 text-sm">
            <Link href="/shop" className="text-left hover:text-amber-600">
              Shop Collection
            </Link>
            <Link href="/about" className="text-left hover:text-amber-600">
              Our Story
            </Link>
            <Link href="/contact" className="text-left hover:text-amber-600">
              Support
            </Link>
          </div>
        </div>

        {/* Newsletter Section */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Newsletter</h3>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="bg-stone-800 px-4 py-2 w-full outline-none focus:ring-1 focus:ring-amber-700"
            />
            <button className="bg-amber-700 text-white px-4 hover:bg-amber-800">
              OK
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Updated Admin Link */}
      <div className="text-center mt-12 text-xs border-t border-stone-800 pt-8 flex justify-between container mx-auto px-4">
        <span>© 2024 Leather Steps. All rights reserved.</span>
        <Link href="/admin" className="text-stone-700 hover:text-stone-500">
          Admin Panel
        </Link>
      </div>
    </footer>
  );
}
