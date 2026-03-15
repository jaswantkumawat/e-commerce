import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">

      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto ">

        <Outlet />
      </main>

      <footer className="border-t bg-white text-center p-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Ecommerce
      </footer>

    </div>
  );
};

export default MainLayout;