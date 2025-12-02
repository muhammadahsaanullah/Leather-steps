// pages/index.js

import React from "react";
import { ArrowRight, Star } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

// --- MOCK DATA (Initial State) ---
// This data should ideally be fetched from an API in a real application,
// but for now, we keep the mock data here for the Home page to use.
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

// In a real app, state management (e.g., Redux, Zustand) or React Context
// would handle cart/global state. For now, we simulate this by providing
// a mock context structure and using `useState` in the main `App` file.

/**
 * Mocking global state functions/objects for Next.js pages.
 * In a real Next.js app, these would come from React Context or a global store.
 * We use placeholder functions that alert and log for now.
 */
const mockGlobalState = {
  products: INITIAL_PRODUCTS,
  navigate: (page, product = null) => {
    // In Next.js, 'navigate' is replaced by `next/router` or `next/link`.
    // We'll use window.location for basic demo routing now,
    // but you should implement Next.js routing.
    if (page === "shop") window.location.href = "/shop";
    if (page === "product" && product)
      window.location.href = `/product/${product.id}`;
    console.log(`Navigating to: ${page} with product ID: ${product?.id}`);
  },
  addToCart: (product) => {
    alert(`MOCK: ${product.name} added to cart! (Implement real cart logic)`);
    console.log(`MOCK: Added product ID ${product.id} to cart.`);
  },
};

export default function Home() {
  const { products, navigate } = mockGlobalState;

  // 1. PAGE: HOME
  return (
    <div className="font-sans antialiased text-stone-800 bg-stone-50 min-h-screen flex flex-col">
      <Navbar cartCount={0} navigate={navigate} />{" "}
      {/* Pass minimal props to Navbar */}
      <main className="grow">
        <div className="min-h-screen bg-stone-50 text-stone-900">
          {/* Hero Section */}
          <div className="bg-stone-900 text-white py-24 px-4 text-center relative overflow-hidden">
            <div className="max-w-3xl mx-auto z-10 relative">
              <h2 className="text-5xl font-serif mb-6 text-amber-50">
                Walk with Dignity
              </h2>
              <p className="text-lg text-stone-300 mb-8">
                Premium handcrafted leather shoes designed for comfort and
                longevity.
              </p>
              <button
                onClick={() => navigate("shop")}
                className="bg-amber-700 text-white px-8 py-3 font-bold tracking-widest hover:bg-amber-800 inline-flex items-center"
              >
                SHOP NOW <ArrowRight className="ml-2" size={18} />
              </button>
            </div>
          </div>

          {/* Featured Collection */}
          <div className="container mx-auto py-16 px-4">
            <h3 className="text-3xl font-serif text-center mb-12 text-stone-800">
              Featured Collection
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {products.slice(0, 3).map((product) => (
                <div
                  key={product.id}
                  className="group cursor-pointer"
                  onClick={() => navigate("product", product)}
                >
                  <div className="bg-stone-200 h-80 mb-4 overflow-hidden relative">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width="500"
                      height="500"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="font-bold text-lg">{product.name}</h4>
                      <p className="text-stone-500 text-sm">
                        {product.category}
                      </p>
                    </div>
                    <span className="text-amber-700 font-bold">
                      ${product.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
