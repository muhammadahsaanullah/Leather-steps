// pages/shop.js

import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

// --- MOCK DATA (Ideally this would come from an API call or Context/Redux) ---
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
 * Mocking global state functions/objects for Next.js pages.
 * In a real Next.js app, these would come from React Context or a global store.
 * We use a placeholder function for the cart action.
 */
const mockGlobalState = {
  products: INITIAL_PRODUCTS,
  addToCart: (product) => {
    alert(`MOCK: ${product.name} added to cart! (Implement real cart logic)`);
    console.log(`MOCK: Added product ID ${product.id} to cart.`);
  },
};

export default function ShopPage() {
  const { products, addToCart } = mockGlobalState;

  return (
    <div className="font-sans antialiased text-stone-800 bg-stone-50 min-h-screen flex flex-col">
      {/* Assuming Navbar and Footer are imported from '../components' */}
      <Navbar cartCount={0} />

      <main className="grow">
        <div className="container mx-auto py-12 px-4 bg-stone-50 min-h-screen">
          <h2 className="text-4xl font-serif text-center mb-4 text-stone-900">
            The Collection
          </h2>

          {/* Mock Filter/Category Tabs */}
          <div className="text-center text-stone-500 mb-12 flex justify-center space-x-4">
            <span className="font-bold text-stone-900 cursor-pointer hover:text-amber-700">
              All
            </span>
            <span>|</span>
            <span className="cursor-pointer hover:text-amber-700">Formal</span>
            <span>|</span>
            <span className="cursor-pointer hover:text-amber-700">Casual</span>
            <span>|</span>
            <span className="cursor-pointer hover:text-amber-700">Boots</span>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white p-4 shadow-sm border border-stone-100 hover:shadow-lg transition-shadow"
              >
                {/* Product Image Link */}
                <Link href={`/product/${product.id}`}>
                  <div className="h-64 bg-stone-200 mb-4 cursor-pointer overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width="500"
                      height="500"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </Link>

                {/* Product Info */}
                <Link
                  href={`/product/${product.id}`}
                  className="hover:text-amber-700 transition-colors"
                >
                  <h3 className="font-bold text-lg">{product.name}</h3>
                </Link>
                <p className="text-sm text-stone-500 mb-3">
                  {product.category}
                </p>

                {/* Price and Add to Cart */}
                <div className="flex justify-between items-center">
                  <span className="font-bold text-stone-900">
                    ${product.price}
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className="text-sm border border-stone-300 px-3 py-1 hover:bg-stone-900 hover:text-white transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
