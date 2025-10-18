import React from "react";
import Button from "../Shared/Button";

const ProductCard = ({ data }) => {
  return (
    <div className="mb-10">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {/* card section */}
        {data.map((data) => (
          <div className="group w-full" key={data.id}>
            <div className="relative overflow-hidden rounded-md flex justify-center items-center">
              <img
                src={data.img}
                alt=""
                className="h-[180px] w-full max-w-full object-contain rounded-md group-hover:scale-105 duration-300"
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
                  bgColor={"bg-primary"}
                  textColor={"text-white"}
                />
              </div>
            </div>
            <div className="leading-7 text-center">
              <h2 className="font-semibold">{data.title}</h2>
              <h2 className="font-bold">${data.price}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
