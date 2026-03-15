interface CartSummaryProps {
  subtotal: number;
  totalItems: number;
}

export default function CartSummary({
  subtotal,
  totalItems,
}: CartSummaryProps) {
  return (
    <div className="border border-gray-200 rounded-xl p-6 h-fit bg-white shadow-sm sticky top-24">

      <h2 className="text-lg font-semibold mb-4">
        Order Summary
      </h2>

      <div className="flex justify-between text-sm mb-2">
        <span>Total Items</span>
        <span>{totalItems}</span>
      </div>

      <div className="flex justify-between text-sm mb-4">
        <span>Subtotal</span>
        <span>₹{subtotal.toFixed(2)}</span>
      </div>

      <div className="border-t pt-4 flex justify-between font-bold text-lg">
        <span>Total</span>
        <span>₹{subtotal.toFixed(2)}</span>
      </div>

      <button className="mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition cursor-pointer">
        Checkout
      </button>

    </div>
  );
}