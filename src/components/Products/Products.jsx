import React, { useState } from "react";
import Heading from "../Shared/Heading";
import ProductCard from "./ProductCard";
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
    price: 1500,
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img2,
    title: "Smart Watch Samsung",
    price: 220,
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img3,
    title: "Smart Watch Samsung 3",
    price: 340,
    aosDelay: "400",
  },
  {
    id: 4,
    img: Img4,
    title: "Samsung Buds 2",
    price: 120,
    aosDelay: "600",
  },
  {
    id: 5,
    img: Img5,
    title: "Meta AI Glasses",
    price: 620,
    aosDelay: "800",
  },
  {
    id: 6,
    img: Img6,
    title: "Telex Headphone",
    price: 190,
    aosDelay: "1000",
  },
  {
    id: 7,
    img: Img7,
    title: "Boat Headphone Pro",
    price: 270,
    aosDelay: "1200",
  },
  {
    id: 8,
    img: Img8,
    title: "Boat Headphone",
    price: 230,
    aosDelay: "1400",
  },
];

const Products = ({ searchTerm }) => {
  const [sortKey, setSortKey] = useState("default");

  const filteredProducts = ProductsData.filter((product) => {
    if (!searchTerm || searchTerm.length < 2) {
      return true;
    }

    const normalizedTitle = product.title.toLowerCase();
    return normalizedTitle.includes(searchTerm);
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortKey === "price-asc") {
      return a.price - b.price;
    }
    if (sortKey === "price-desc") {
      return b.price - a.price;
    }
    if (sortKey === "title-asc") {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  return (
    <div id="products" className="py-8">
      <div className="container">
        <Heading
          title={searchTerm ? "Search Results" : "Our Products"}
          subtitle={
            searchTerm
              ? `Filtering by: "${searchTerm}"`
              : "Explore Our Products"
          }
        />
        <div className="flex justify-end mb-4 pr-4">
          <label
            htmlFor="sort-select"
            className="mr-2 text-gray-700 dark:text-gray-300 font-medium"
          >
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value)}
            className="rounded-md border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white p-1 focus:ring-primary focus:border-primary"
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="title-asc">Name: A to Z</option>
          </select>
        </div>
        {filteredProducts.length === 0 && searchTerm && (
          <p className="text-center text-xl text-red-500 dark:text-red-400 py-20">
            No products found matching "{searchTerm}".
          </p>
        )}
        <ProductCard data={sortedProducts} />
      </div>
    </div>
  );
};

export default Products;
