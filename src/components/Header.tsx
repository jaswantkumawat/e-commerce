// This is Navbar with logo which links for Home page of product listing , and also having cart page link.
// uses useCart custom hook Context to acces cart counts.
import { ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

type Nav = {
  title: string;
  href: string;
  icon: ReactNode;
  count?:number
};

const Header = () => {
  const { cart } = useCart();  
const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const navigations: Nav[] = [
    { title: "Cart", href: "/cart", icon: <ShoppingBag size={20} />, count:count  },
  ];
  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4">
        <Link to="/">
          <img src="/logo.png" className="h-20 w-auto" alt="Logo" />
        </Link>

        <ul className="flex items-center gap-6">
          {navigations.map((nav) => (
            <li key={nav.href}>
              <Link
                to={nav.href}
                className="flex items-center gap-2 font-medium hover:text-blue-600 transition"
              >
                {nav.icon}
                {nav.title}
                  {nav.count !== undefined && nav.count > 0 && (
                  <span className=" bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {nav.count}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;