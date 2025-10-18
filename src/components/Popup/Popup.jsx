import React, { useEffect, useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { FaTrash } from "react-icons/fa";
import { useCart } from "../../context/Context.jsx";

const ANIMATION_DURATION = 300;

const Popup = ({ orderPopup, handleOrderPopup }) => {
  const { cartItems, removeFromCart } = useCart();

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (orderPopup) {
      setIsMounted(true);
    } else if (isMounted) {
      const timer = setTimeout(() => {
        setIsMounted(false);
      }, ANIMATION_DURATION);

      return () => clearTimeout(timer);
    }
  }, [orderPopup, isMounted]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (orderPopup && event.key === "Escape") {
        handleOrderPopup();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [orderPopup, handleOrderPopup]);

  if (!orderPopup && !isMounted) {
    return null;
  }

  const isVisible = orderPopup;

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div
      className={`
        h-screen w-screen fixed top-0 left-0 z-50 backdrop-blur-sm 
        bg-black/50 transition-opacity duration-${ANIMATION_DURATION} 
        ${isVisible ? "opacity-100" : "opacity-0"}
      `}
      onClick={handleOrderPopup}
    >
      <div
        className={`
          fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 
          shadow-2xl bg-white dark:bg-gray-900 dark:text-white 
          w-[350px] rounded-xl transition-all duration-${ANIMATION_DURATION} 
          ${
            isVisible
              ? "opacity-100 translate-y-[-50%]"
              : "opacity-0 translate-y-[-60%]"
          }
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header section */}
        <div className="flex justify-between items-center border-b pb-2 mb-4">
          <h1 className="text-xl font-bold">Shopping Cart</h1>
          <div>
            <IoCloseOutline
              onClick={handleOrderPopup}
              className="text-3xl cursor-pointer hover:text-red-500"
            />
          </div>
        </div>
        <div className="max-h-[350px] overflow-y-auto pr-2">
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 py-10">
              Your cart is empty!
            </p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b last:border-b-0 py-3"
              >
                <div className="flex items-center gap-3 w-3/5">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-10 h-10 object-contain rounded-sm"
                  />
                  <div>
                    <h3 className="font-semibold text-sm line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      ${item.price.toFixed(2)} x {item.quantity}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="font-bold text-sm min-w-[50px] text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 transition-colors duration-200 p-1"
                    title="Remove item"
                  >
                    <FaTrash size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Section */}
        {cartItems.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between font-bold text-lg mb-4">
              <span>Total:</span>
              <span className="text-primary">${totalPrice.toFixed(2)}</span>
            </div>
            <button
              className="w-full bg-primary text-white py-2 rounded-full hover:bg-primary/90 duration-300 font-semibold"
              onClick={handleOrderPopup}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Popup;
