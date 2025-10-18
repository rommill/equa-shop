import React from "react";
import Button from "../Shared/Button";
import { useCart } from "../../context/Context.jsx";

const ANIMATION_DURATION = 1200;

const ProductCard = ({ data }) => {
  const { addToCart } = useCart();

  const triggerFlyToCartAnimation = (e, product) => {
    const sourceEl = e.currentTarget.closest(".product-card-item");

    const cartIcon = document.querySelector(".cart-icon-target");

    if (!sourceEl || !cartIcon) {
      addToCart(product);
      return;
    }

    const sourceRect = sourceEl.getBoundingClientRect();
    const cartRect = cartIcon.getBoundingClientRect();
    const flyingEl = document.createElement("div");

    flyingEl.classList.add(
      "fixed",
      "z-[200]",
      "transition-all",
      "ease-in-out",
      `duration-[${ANIMATION_DURATION}ms]`,
      "w-16",
      "h-16",
      "rounded-full",
      "overflow-hidden",
      "shadow-2xl"
    );

    flyingEl.style.left = `${sourceRect.left + sourceRect.width / 2 - 32}px`;
    flyingEl.style.top = `${sourceRect.top + sourceRect.height / 2 - 32}px`;
    flyingEl.style.opacity = "1";

    const img = document.createElement("img");
    img.src = product.img;
    img.className = "w-full h-full object-contain bg-white dark:bg-gray-900";
    flyingEl.appendChild(img);

    document.body.appendChild(flyingEl);

    setTimeout(() => {
      flyingEl.style.left = `${cartRect.left + cartRect.width / 2 - 8}px`;
      flyingEl.style.top = `${cartRect.top + cartRect.height / 2 - 8}px`;
      flyingEl.style.transform = "scale(0.2)";
      flyingEl.style.opacity = "0.5";
    }, 10);

    addToCart(product);

    setTimeout(() => {
      flyingEl.remove();
    }, ANIMATION_DURATION + 50);
  };

  return (
    <div className="mb-10">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-5">
        {/* card section */}
        {data.map((product) => (
          <div
            data-aos="fade-up"
            data-aos-delay={product.aosDelay}
            className="group w-full product-card-item"
            key={product.id}
          >
            <div className="relative overflow-hidden rounded-md flex justify-center items-center">
              <img
                src={product.img}
                alt={product.title}
                className="h-[150px] sm:h-[180px] w-full max-w-full object-contain rounded-md group-hover:scale-105 duration-300 p-2"
              />

              {/* hover button */}
              <div
                className="absolute top-0 left-0 w-full h-full 
                           flex justify-center items-center 
                           bg-black/40 backdrop-blur-sm
                           opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
              >
                <Button
                  text={"Add to cart"}
                  onClick={(e) => triggerFlyToCartAnimation(e, product)}
                  bgColor={"bg-primary"}
                  textColor={"text-white"}
                />
              </div>
            </div>
            <div className="leading-7 text-center pt-2">
              <h2 className="font-semibold line-clamp-1">{product.title}</h2>
              <h2 className="font-bold text-lg">${product.price}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
