// This is the single page for product detail , it will fetch product with slug and render details here .
// User can also add to cart and update quantity from here.
import { Minus, Plus, RefreshCw, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductDetailSkeleton from "../components/skeletons/ProductDetailSkeleton";
import { ApiRoutes } from "../constants/ApiRoutes";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/Product";

const ProductDetails = () => {
  const { slug } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();

  const fetchProduct = async () => {
    if (!slug) return;

    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`${ApiRoutes.products}/slug/${slug}`);

      if (!res.ok) {
        throw new Error("Product not found");
      }

      const data = await res.json();
      setProduct(data);
    } catch (err) {
      setError("Failed to load product. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [slug]);


  if (loading) {
    return <ProductDetailSkeleton />;
  }


  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <p className="text-red-500 font-medium">{error}</p>

        <button
          onClick={fetchProduct}
          className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-100"
        >
          <RefreshCw size={16} />
          Retry
        </button>
      </div>
    );
  }

  if (!product) return null;


  const cartItem = cart.find((item) => item.id === product.id);

  const increase = () => {
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity + 1);
    }
  };

  const decrease = () => {
    if (!cartItem) return;

    if (cartItem.quantity === 1) {
      removeFromCart(product.id);
    } else {
      updateQuantity(product.id, cartItem.quantity - 1);
    }
  };


  return (
 
    <div className="grid md:grid-cols-2 gap-10 mt-5">
      
  
      <div className="bg-gray-100 p-10 rounded-xl">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="h-96 mx-auto object-contain"
        />
      </div>

   
      <div className="flex flex-col gap-4">

        <p className="text-sm text-gray-500 uppercase">
          {product.category?.name}
        </p>

        <h1 className="text-2xl font-bold">{product.title}</h1>

        <p className="text-gray-600">{product.description}</p>

        <div className="text-2xl font-bold">
          ₹{product.price.toFixed(2)}
        </div>

  
        {!cartItem ? (
          <button
            onClick={() => addToCart(product)}
            className="bg-black text-white cursor-pointer px-6 py-3 rounded-lg flex items-center gap-2 w-fit hover:opacity-90"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center gap-4  bg-gray-100 w-fit px-4 py-2 rounded-lg">
            <button onClick={decrease} className="cursor-pointer" >
              <Minus />
            </button>

            <span className="font-semibold text-lg">
              {cartItem.quantity}
            </span>

            <button onClick={increase} className="cursor-pointer" >
              <Plus />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductDetails;