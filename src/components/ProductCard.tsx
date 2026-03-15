"use client";

import { ShoppingCart, Plus, Minus, Loader2 } from "lucide-react";
import type { Product } from "../types/Product";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();

  const [isAdding, setIsAdding] = useState(false);

  const cartItem = cart.find((item) => item.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();

    setIsAdding(true);

    setTimeout(() => {
      addToCart(product);
      setIsAdding(false);
    }, 450);
  };

  const increase = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity + 1);
    }
  };

  const decrease = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!cartItem) return;

    if (cartItem.quantity === 1) {
      removeFromCart(product.id);
    } else {
      updateQuantity(product.id, cartItem.quantity - 1);
    }
  };

  return (
    <article
      onClick={() => navigate(`/${product.slug}`)}
      className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Image */}
      <div className="relative bg-gray-100 aspect-square overflow-hidden">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
        />

        {/* Cart Controls */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200">

          {/* ADD BUTTON */}
          {!cartItem && !isAdding && (
            <button
              onClick={handleAddToCart}
              className="bg-black text-white px-4 py-2 rounded-lg text-xs whitespace-nowrap cursor-pointer flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          )}

          {/* ADDING STATE */}
          {isAdding && (
            <div className="bg-black text-white px-4 py-2 rounded-lg text-xs flex items-center gap-2 shadow-lg animate-pulse">
              <Loader2 className="w-4 h-4 animate-spin" />
              Adding...
            </div>
          )}

          {/* COUNTER */}
          {cartItem && (
            <div className="flex items-center gap-3 bg-white shadow-lg rounded-lg px-3 py-2 scale-100 transition-transform duration-200">
              <button
                onClick={decrease}
                className="p-1 rounded hover:bg-gray-100 active:scale-90 transition"
              >
                <Minus className="w-4 h-4" />
              </button>

              <span className="text-sm font-semibold">
                {cartItem.quantity}
              </span>

              <button
                onClick={increase}
                className="p-1 rounded hover:bg-gray-100 active:scale-90 transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3">
        <p className="text-xs uppercase text-gray-400 tracking-wide">
          {product.category?.name}
        </p>

        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 min-h-10">
          {product.title}
        </h3>

        <div className="flex items-center justify-between pt-1">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price}
          </span>
        </div>
      </div>
    </article>
  );
}