import React from "react";
import Button from "../Shared/Button";
import Image1 from "../../assets/category/earphone.png";
import Image2 from "../../assets/category/monitor.png";
import Image3 from "../../assets/category/tvset.png";

const Category = () => {
  return (
    <div className="py-8">
      <div className="container mx-auto">
        {" "}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {/* first col */}
          <div className="py-10 pl-5 bg-gradient-to-tr from-brandYellow/90 to-black/90 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">
                  Earphone
                </p>
                <Button
                  text="Browse"
                  bgColor={"bg-primary"}
                  textColor={"text-white"}
                />
              </div>
            </div>
            <img
              src={Image1}
              alt="Earphone"
              className="w-[150px] sm:w-[200px] absolute top-0 right-0"
            />
          </div>

          {/* second col */}
          <div className="py-10 pl-5 bg-gradient-to-br from-black/90 to-brandYellow/90 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">
                  Monitors
                </p>
                <Button
                  text="Browse"
                  bgColor={"bg-primary"}
                  textColor={"text-white"}
                />
              </div>
            </div>
            <img
              src={Image2}
              alt="Monitor"
              className="w-[140px] sm:w-[185px] absolute top-0 right-0"
            />
          </div>

          <div className="col-span-1 sm:col-span-2 py-10 pl-5 bg-gradient-to-tr from-brandYellow/90 to-black/90 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">
                  Tv-set
                </p>
                <Button
                  text="Browse"
                  bgColor={"bg-primary"}
                  textColor={"text-white"}
                />
              </div>
            </div>
            <img
              src={Image3}
              alt="TV Set"
              className="w-[250px] sm:w-[310px] absolute top-0 right-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
