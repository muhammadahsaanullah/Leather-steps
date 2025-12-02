// pages/admin.js

import React, { useState, useMemo } from "react";
import { Plus, Edit, Save, LogOut, Lock, X, Trash2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

// --- MOCK DATA (Initial State - Keep data source here for simplicity) ---
const INITIAL_PRODUCTS_MOCK = [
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

// --- Sub-Component: Product Form Modal ---
const ProductFormModal = ({
  showForm,
  setShowForm,
  editForm,
  setEditForm,
  isEditing,
  handleSubmit,
}) => {
  if (!showForm) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-8 max-w-lg w-full rounded shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between mb-6 border-b pb-3">
          <h3 className="text-2xl font-serif text-stone-900">
            {isEditing ? "Edit Product" : "Add New Product"}
          </h3>
          <button
            onClick={() => setShowForm(false)}
            className="text-stone-500 hover:text-red-500"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1">Product Name</label>
            <input
              required
              className="w-full border p-2 focus:border-amber-700 outline-none"
              value={editForm.name}
              onChange={(e) =>
                setEditForm({ ...editForm, name: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Price ($)</label>
              <input
                required
                type="number"
                step="0.01"
                className="w-full border p-2 focus:border-amber-700 outline-none"
                value={editForm.price}
                onChange={(e) =>
                  setEditForm({ ...editForm, price: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Category</label>
              <select
                className="w-full border p-2 focus:border-amber-700 outline-none"
                value={editForm.category}
                onChange={(e) =>
                  setEditForm({ ...editForm, category: e.target.value })
                }
              >
                <option value="Formal">Formal</option>
                <option value="Casual">Casual</option>
                <option value="Boots">Boots</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Image URL</label>
            <input
              required
              className="w-full border p-2 focus:border-amber-700 outline-none"
              value={editForm.image}
              onChange={(e) =>
                setEditForm({ ...editForm, image: e.target.value })
              }
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Description</label>
            <textarea
              required
              className="w-full border p-2 focus:border-amber-700 outline-none"
              rows="3"
              value={editForm.description}
              onChange={(e) =>
                setEditForm({ ...editForm, description: e.target.value })
              }
            />
          </div>
          <button
            type="submit"
            className="w-full bg-stone-900 text-white py-3 font-bold hover:bg-stone-700 flex justify-center items-center gap-2 transition-colors"
          >
            <Save size={18} /> {isEditing ? "UPDATE PRODUCT" : "ADD PRODUCT"}
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Main Admin Component ---
export default function AdminPage() {
  // Application-wide state (should be in Context/Redux, but here for completeness)
  const [products, setProducts] = useState(INITIAL_PRODUCTS_MOCK);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Login State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Dashboard State
  const [isEditing, setIsEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editForm, setEditForm] = useState({
    id: null,
    name: "",
    price: "",
    category: "Formal",
    image: "",
    description: "",
  });

  // --- CRUD Handlers ---

  const handleAddProduct = (newProduct) => {
    // Generate a new unique ID
    const id =
      products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    setProducts([
      ...products,
      { ...newProduct, id, price: Number(newProduct.price) },
    ]);
  };

  const handleUpdateProduct = (updatedProduct) => {
    setProducts(
      products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const handleDeleteProduct = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this product? This cannot be undone."
      )
    ) {
      setProducts(products.filter((p) => p.id !== id));
      // NOTE: In a real app, you would also clear this item from any active carts.
    }
  };

  // --- UI/Form Handlers ---

  const openAdd = () => {
    setEditForm({
      id: null,
      name: "",
      price: "",
      category: "Formal",
      image: "",
      description: "",
    });
    setIsEditing(false);
    setShowForm(true);
  };

  const openEdit = (product) => {
    // Ensure price is a string for the input field
    setEditForm({ ...product, price: String(product.price) });
    setIsEditing(true);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Convert price back to number before saving
    const productToSave = { ...editForm, price: Number(editForm.price) };

    if (isEditing) {
      handleUpdateProduct(productToSave);
    } else {
      handleAddProduct(productToSave);
    }
    setShowForm(false);
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  // --- Login Authentication ---
  const handleLogin = (e) => {
    e.preventDefault();
    // HARDCODED AUTHENTICATION FOR DEMO
    if (username === "admin" && password === "admin") {
      setIsAdminLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid credentials (Hint: admin / admin)");
    }
  };

  // --- RENDER LOGIN FORM ---
  if (!isAdminLoggedIn) {
    return (
      <div className="font-sans antialiased text-stone-800 bg-stone-50 min-h-screen flex flex-col">
        <Navbar cartCount={0} />
        <div className="container mx-auto px-4 flex items-center justify-center grow py-20">
          <div className="bg-white p-8 shadow-xl border border-stone-200 w-full max-w-md rounded-lg">
            <div className="text-center mb-6">
              <Lock className="mx-auto h-12 w-12 text-amber-700" />
              <h2 className="text-3xl font-serif mt-2 text-stone-900">
                Admin Login
              </h2>
              <p className="text-stone-500 text-sm mt-1">
                Inventory Management Access
              </p>
            </div>

            {loginError && (
              <div className="bg-red-50 text-red-600 p-3 mb-4 text-sm text-center border border-red-200 rounded">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full p-3 border border-stone-300 bg-stone-50 focus:outline-none focus:border-amber-700"
                  placeholder="admin"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 border border-stone-300 bg-stone-50 focus:outline-none focus:border-amber-700"
                  placeholder="admin"
                />
              </div>
              <button className="w-full bg-stone-900 text-white py-3 font-bold hover:bg-stone-700 transition-colors">
                SECURE LOGIN
              </button>
            </form>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // --- RENDER ADMIN DASHBOARD ---
  return (
    <div className="font-sans antialiased text-stone-800 bg-stone-50 min-h-screen flex flex-col">
      <Navbar
        cartCount={0}
        isAdminLoggedIn={isAdminLoggedIn}
        handleLogout={handleLogout}
      />

      <main className="grow">
        <div className="container mx-auto py-16 px-4">
          {/* Header and Actions */}
          <div className="flex justify-between items-center mb-8 bg-white p-6 shadow-md border border-stone-100">
            <div>
              <h2 className="text-3xl font-serif text-stone-900">
                Inventory Management
              </h2>
              <p className="text-stone-500">
                Total Products: {products.length}
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={openAdd}
                className="bg-amber-700 text-white px-4 py-2 flex items-center gap-2 font-bold hover:bg-amber-800 transition-colors"
              >
                <Plus size={18} /> Add Product
              </button>
              {/* Logout button moved to Navbar, but kept here for fallback visibility */}
              <button
                onClick={handleLogout}
                className="bg-stone-200 text-stone-800 px-4 py-2 flex items-center gap-2 hover:bg-stone-300"
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>

          {/* Product Form Modal */}
          <ProductFormModal
            showForm={showForm}
            setShowForm={setShowForm}
            editForm={editForm}
            setEditForm={setEditForm}
            isEditing={isEditing}
            handleSubmit={handleSubmit}
          />

          {/* Product List Table */}
          <div className="bg-white border border-stone-200 shadow-lg overflow-hidden mt-8 rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead className="bg-stone-100 text-stone-700 text-sm uppercase tracking-wider">
                <tr>
                  <th className="p-4 border-b">ID</th>
                  <th className="p-4 border-b">Image</th>
                  <th className="p-4 border-b">Name</th>
                  <th className="p-4 border-b">Category</th>
                  <th className="p-4 border-b">Price</th>
                  <th className="p-4 border-b text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-stone-50 border-b last:border-0 transition-colors"
                  >
                    <td className="p-4 text-stone-500">{product.id}</td>
                    <td className="p-4">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width="500"
                        height="500"
                        className="w-12 h-12 object-cover rounded bg-stone-200"
                      />
                    </td>
                    <td className="p-4 font-medium">{product.name}</td>
                    <td className="p-4 text-sm text-stone-600">
                      {product.category}
                    </td>
                    <td className="p-4 font-bold">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => openEdit(product)}
                        className="text-blue-600 hover:text-blue-800 p-2 rounded-full hover:bg-blue-50 transition-colors"
                        title="Edit"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-50 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {products.length === 0 && (
              <div className="p-8 text-center text-stone-500">
                No products found. Add a new product to begin managing
                inventory.
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
