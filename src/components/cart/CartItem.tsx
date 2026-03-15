import { Minus, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface CartItemProps {
  item: any;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
}

export default function CartItem({
  item,
  removeFromCart,
  updateQuantity,
}: CartItemProps) {
  const navigate = useNavigate()
  return (
    <div onClick={() => navigate(`/${item.slug}`)} className="flex cursor-pointer items-center gap-5 border border-gray-200 rounded-xl p-4 bg-white shadow-sm">

      <div className="bg-gray-100 p-3 rounded-lg">
        <img
          src={item.images?.[0]}
          alt={item.title}
          className="h-16 w-16 object-contain"
        />
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-gray-800 line-clamp-1">
          {item.title}
        </h3>

        <p className="text-sm text-gray-500">
          ₹{item.price.toFixed(2)}
        </p>
      </div>

      <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-1">

        <button
          className="cursor-pointer hover:bg-gray-200 rounded transition-all duration-300"
          onClick={(e:any) =>{
          e.stopPropagation();
            item.quantity === 1
              ? removeFromCart(item.id)
              : updateQuantity(item.id, item.quantity - 1)}
          }
        >
          <Minus size={16} />
        </button>

        <span className="font-semibold">{item.quantity}</span>

        <button
          className="cursor-pointer hover:bg-gray-200 rounded transition-all duration-300"
          onClick={(e:any) =>  {  e.stopPropagation(); updateQuantity(item.id, item.quantity + 1)}}
        >
          <Plus size={16} />
        </button>

      </div>

      <div className="font-semibold w-24 text-right">
        ₹{(item.price * item.quantity).toFixed(2)}
      </div>

      <button
        className="text-red-500 hover:text-red-600 cursor-pointer"
        onClick={(e:any) =>{   e.stopPropagation(); removeFromCart(item.id)}}
      >
        <Trash2 size={18} />
      </button>

    </div>
  );
}