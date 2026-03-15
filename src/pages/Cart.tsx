// This is the Cart page where all the products are shown which is in the cart .
// Calculations are shown in the summary .
// user can update quantity and remove product cart .
import { useCart } from "../context/CartContext";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  if (!cart.length) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-gray-500">
        <div className="text-6xl mb-4">🛒</div>
        <p className="text-lg font-medium">Your cart is empty</p>
        <p className="text-sm text-gray-400">
          Add some products to get started
        </p>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-[2fr_1fr] gap-10 max-w-7xl mx-auto p-5">

  
      <div className="space-y-4">
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />
        ))}
      </div>

  
      <CartSummary
      subtotal={subtotal}
        totalItems={totalItems}
      />

    </div>
  );
};

export default Cart;