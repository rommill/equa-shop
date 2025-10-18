import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { HashLink as Link } from "react-router-hash-link";
import { FaSearch } from "react-icons/fa";

const MobileMenu = ({
  isMenuOpen,
  setIsMenuOpen,
  NavLinks,
  onSearchChange,
}) => {
  const [searchText, setSearchText] = useState("");

  const clearSearch = () => {
    setSearchText("");
    onSearchChange("");
  };

  const handleSearchAndNavigate = (e) => {
    const value = e.target.value;
    setSearchText(value);
    onSearchChange(value);

    if (value.length > 0) {
      setIsMenuOpen(false);

      const productsSection = document.getElementById("products");
      if (productsSection) {
        setTimeout(() => {
          productsSection.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    }
  };

  return (
    <div
      className={`fixed top-0 right-0 w-3/4 h-full bg-white dark:bg-gray-800 shadow-xl 
                   transform transition-transform duration-300 md:hidden z-50 ${
                     isMenuOpen ? "translate-x-0" : "translate-x-full"
                   }`}
    >
      <div className="p-5">
        <div className="flex justify-between items-center border-b pb-3 border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-primary dark:text-white">
            Menu
          </h2>
          <IoClose
            onClick={() => setIsMenuOpen(false)}
            className="text-3xl cursor-pointer text-gray-700 dark:text-white hover:text-red-500 transition-colors duration-200"
          />
        </div>
        <div className="relative my-4">
          <input
            type="text"
            placeholder="Search products..."
            value={searchText}
            onChange={handleSearchAndNavigate}
            className="w-full rounded-full border border-gray-300 px-4 py-2 pr-10
                       focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white placeholder-gray-400"
          />
          {searchText ? (
            <IoClose
              onClick={clearSearch}
              className="absolute top-1/2 -translate-y-1/2 right-3 text-xl text-gray-400 cursor-pointer hover:text-red-500"
            />
          ) : (
            <FaSearch className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-400" />
          )}
        </div>
        <ul className="flex flex-col gap-4 mt-5">
          {NavLinks.map((item, index) => (
            <li key={index}>
              <Link
                to={item.link}
                smooth
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-primary transition-colors duration-200 block py-2"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MobileMenu;
