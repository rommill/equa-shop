import React, { useState } from "react";
import { IoMenu } from "react-icons/io5";
import MobileMenu from "./MobileMenu.jsx";
import { FaCartShopping } from "react-icons/fa6";
import DarkMode from "./DarkMode.jsx";
import { HashLink as Link } from "react-router-hash-link";
import { FaSearch } from "react-icons/fa"; // Импортируем иконку поиска
import { useCart } from "../../context/Context.jsx";

const NavLinks = [
  { title: "Home", link: "/#home" },
  { title: "Products", link: "/#products" },
  { title: "Blog", link: "/#blog" },
  { title: "Contact", link: "/#footer-contact" },
];

const Navbar = ({ handleOrderPopup, onSearchChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed top-0 w-full z-50 shadow-md bg-white dark:bg-gray-900">
      <div className="container mx-auto flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
        <Link
          to="/#home"
          smooth
          className="text-2xl font-bold text-primary dark:text-white transition-colors duration-300 hover:text-gray-700"
        >
          Roman's Shop
        </Link>
        <div className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-6">
            {NavLinks.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.link}
                  smooth
                  className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors duration-200 font-medium"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search products..."
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-[200px] sm:w-[250px] transition-all duration-300 rounded-full border border-gray-300 px-3 py-1 
              focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-600 dark:bg-gray-800 dark:text-white placeholder-gray-400"
            />
            <FaSearch className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-400 cursor-pointer" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <DarkMode />
          <div className="text-3xl cursor-pointer text-gray-700 dark:text-white relative">
            <FaCartShopping
              onClick={handleOrderPopup}
              className="cart-icon-target hover:scale-110 duration-200"
            />
            {totalItems > 0 && (
              <span
                className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 
                               bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
              >
                {totalItems}
              </span>
            )}
          </div>

          <div className="md:hidden">
            <IoMenu
              onClick={() => setIsMenuOpen(true)}
              className="text-3xl cursor-pointer text-gray-700 dark:text-white hover:text-primary transition-colors duration-200"
            />
          </div>
        </div>
      </div>

      <MobileMenu
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        NavLinks={NavLinks}
        onSearchChange={onSearchChange}
      />
    </div>
  );
};

export default Navbar;
