import React from "react";
import Button from "../Shared/Button";
import Image1 from "../../assets/category/vrgirl.png";
import Image2 from "../../assets/category/btspeaker.png";
import Image3 from "../../assets/category/smartwatch.png";

const Category = () => {
  return (
    <div className="py-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="sm:col-span-2 py-10 pl-5 bg-gradient-to-tr from-brandYellow/90 to-black/90 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">
                  Virtual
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
              alt="VR-гарнитура"
              className="w-[250px] sm:w-[430px] absolute top-7 right-0 sm:-right-12"
            />
          </div>

          <div className="py-10 pl-5 bg-gradient-to-tr from-brandYellow/90 to-black/90 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">
                  Speakers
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
              alt="Bluetooth-колонка"
              className="w-[150px] sm:w-[180px] absolute top-0 right-3"
            />
          </div>

          <div className="py-10 pl-5 bg-gradient-to-br from-black/90 to-brandYellow/90 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p className="text-4xl xl:text-4xl font-bold opacity-20 mb-2">
                  Smartwatch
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
              alt="Смарт-часы"
              className="w-[145px] sm:w-[175px] absolute top-0 right-0"
            />
          </div>
        </div>{" "}
      </div>
    </div>
  );
};

export default Category;
