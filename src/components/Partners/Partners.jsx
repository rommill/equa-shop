import React from "react";
import brand1 from "../../assets/brand/amazon.png";
import brand2 from "../../assets/brand/ebay.png";
import brand3 from "../../assets/brand/elisa.png";
import brand4 from "../../assets/brand/euronics.png";
import brand5 from "../../assets/brand/klick.png.webp";

const BrandData = [
  { id: 1, src: brand1, alt: "Ebay" },
  { id: 2, src: brand2, alt: "Amazon" },
  { id: 3, src: brand3, alt: "Elisa" },
  { id: 4, src: brand4, alt: "Euronics" },
  { id: 5, src: brand5, alt: "Klick" },
];

const Partners = () => {
  const logoClass = "w-[80px] dark:invert";
  return (
    <div
      data-aos="zoom-out"
      className="py-8 mt-16 bg-gray-200 dark:bg-gray-900"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 place-items-center opacity-50">
          {BrandData.map((brand) => (
            <img
              key={brand.id}
              src={brand.src}
              alt={brand.alt + " logo"}
              className={logoClass}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partners;
