import React from "react";
import Heading from "../Shared/Heading";
import ProductCard from "./ProductCard";

//images import
import Img1 from "../../assets/product/Img1.png";
import Img2 from "../../assets/product/Img2.png";
import Img3 from "../../assets/product/Img3.png";
import Img4 from "../../assets/product/Img4.png";
import Img5 from "../../assets/product/Img5.webp";
import Img6 from "../../assets/product/Img6.png";
import Img7 from "../../assets/product/Img7.png";
import Img8 from "../../assets/product/Img8.png";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "DJ Set",
    price: "1500",
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img2,
    title: "Smart Watch Samsung",
    price: "220",
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img3,
    title: "Smart Watch Samsung 3",
    price: "340",
    aosDelay: "400",
  },
  {
    id: 4,
    img: Img4,
    title: "Samsung Buds 2",
    price: "120",
    aosDelay: "600",
  },
  {
    id: 5,
    img: Img5,
    title: "Meta AI Glasses",
    price: "620",
    aosDelay: "800",
  },
  {
    id: 6,
    img: Img6,
    title: "Telex Headphone",
    price: "190",
    aosDelay: "1000",
  },
  {
    id: 7,
    img: Img7,
    title: "Boat Headphone Pro",
    price: "270",
    aosDelay: "1200",
  },
  {
    id: 8,
    img: Img8,
    title: "Boat Headphone",
    price: "230",
    aosDelay: "1400",
  },
];

const Products = () => {
  return (
    <div>
      <div className="container">
        {/* Header section */}
        <Heading title="Our Products" subtitle={"Explore Our Products"} />
        {/* Body section */}
        <ProductCard data={ProductsData} />
      </div>
    </div>
  );
};

export default Products;
