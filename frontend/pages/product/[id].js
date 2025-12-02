// pages/product/[id].js

import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Star, ChevronRight } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Image from "next/image";

// --- MOCK DATA (Initial State) ---
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Oxford Classic",
    price: 180,
    category: "Formal",
    image:
      "https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&q=80&w=800",
    description: "Timeless handcrafted leather oxfords in deep brown.",
  },
  {
    id: 2,
    name: "Urban Chelsea",
    price: 210,
    category: "Boots",
    image:
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=800",
    description: "Sleek black leather Chelsea boots for modern living.",
  },
  {
    id: 3,
    name: "Derby Brogue",
    price: 195,
    category: "Formal",
    image:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&q=80&w=800",
    description: "Intricate detailing meets rugged durability.",
  },
  {
    id: 4,
    name: "Weekender Loafer",
    price: 150,
    category: "Casual",
    image:
      "https://images.unsplash.com/photo-1533867617858-e7b97e0605df?auto=format&fit=crop&q=80&w=800",
    description: "Slip-on comfort with premium stitching.",
  },
  {
    id: 5,
    name: "Ranger Boot",
    price: 240,
    category: "Boots",
    image:
      "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&q=80&w=800",
    description: "Heavy-duty boots for the adventurous soul.",
  },
  {
    id: 6,
    name: "Monk Strap",
    price: 200,
    category: "Formal",
    image:
      "https://images.unsplash.com/photo-1628253747716-0c4f5c90fdda?auto=format&fit=crop&q=80&w=800",
    description: "Sophisticated double strap design in tan leather.",
  },
];

/**
 * Mocking global state functions/objects.
 */
const mockGlobalState = {
  products: INITIAL_PRODUCTS,
  addToCart: (product) => {
    alert(`MOCK: ${product.name} added to cart! (Implement real cart logic)`);
    console.log(`MOCK: Added product ID ${product.id} to cart.`);
  },
};

// Helper to simulate fetching product data
const getProductById = (id) => {
  // Convert id from string (router query) to number
  const productId = parseInt(id);
  return INITIAL_PRODUCTS.find((p) => p.id === productId);
};

export default function ProductPage() {
  const router = useRouter();
  const { id } = router.query;
  const { addToCart } = mockGlobalState;

  // Simulate data fetching
  const selectedProduct = getProductById(id);

  if (router.isFallback || !selectedProduct) {
    // This handles the loading state (router.isFallback) and Product Not Found
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-stone-500">
          Loading or Product Not Found...
        </p>
      </div>
    );
  }

  return (
    <div className="font-sans antialiased text-stone-800 bg-stone-50 min-h-screen flex flex-col">
      <Navbar cartCount={0} />

      <main className="grow">
        <div className="container mx-auto py-16 px-4 bg-stone-50 min-h-screen">
          {/* Back Button */}
          <Link
            href="/shop"
            className="mb-8 text-stone-500 hover:text-black flex items-center w-fit"
          >
            <ChevronRight className="rotate-180 mr-1" size={16} /> Back to Shop
          </Link>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Product Image */}
            <div className="bg-stone-200 aspect-square">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                width="500"
                height="500"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Details */}
            <div>
              <span className="text-amber-700 font-bold tracking-widest text-sm uppercase">
                {selectedProduct.category}
              </span>
              <h2 className="text-4xl font-serif mt-2 mb-4 text-stone-900">
                {selectedProduct.name}
              </h2>

              {/* Rating Mock */}
              <div className="flex text-amber-500 mb-6">
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <span className="text-stone-400 ml-2 text-sm">
                  (24 reviews)
                </span>
              </div>

              <p className="text-3xl font-light mb-6">
                ${selectedProduct.price}
              </p>

              <p className="text-stone-600 mb-8 leading-relaxed">
                {selectedProduct.description} Crafted from premium full-grain
                leather, this shoe offers superior durability and a fit that
                molds to your foot over time. Features a reinforced sole for
                all-day comfort.
              </p>

              {/* Size Selector Mock */}
              <div className="mb-8">
                <label className="block text-sm font-bold mb-2">SIZE</label>
                <div className="flex gap-2">
                  {[7, 8, 9, 10, 11, 12].map((size) => (
                    <button
                      key={size}
                      className="w-10 h-10 border border-stone-300 hover:border-black hover:bg-black hover:text-white transition-colors"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => addToCart(selectedProduct)}
                className="w-full bg-amber-700 text-white py-4 font-bold tracking-widest hover:bg-amber-800"
              >
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
