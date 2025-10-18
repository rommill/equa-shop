import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Category from "./components/Category/Category";
import Category2 from "./components/Category/Category2";
import Services from "./components/Services/Services";
import Banner from "./components/Banner/Banner";
import Partners from "./components/Partners/Partners";

import tvset from "./assets/category/tvset.png";
import applewatch from "./assets/category/applewatch.png";
import Products from "./components/Products/Products";
import Blogs from "./components/Blogs/Blogs";

const BannerData = {
  discount: "30% OFF",
  title: "Fine Smile",
  date: "10 Nov to 20 Nov",
  image: tvset,
  title2: "True Colors",
  title3: "Winter Sale",
  title4:
    "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident illum obcaecati reiciendis earum necessitatibus. Enim, quam? Repudiandae",
  bgColor: "#f42c37",
};

const BannerData2 = {
  discount: "14% OFF",
  title: "Happy Hours",
  date: "14 Feb to 20 Feb",
  image: applewatch,
  title2: "Apple Watch",
  title3: "Happy Valentine Sale",
  title4:
    "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident illum obcaecati reiciendis earum necessitatibus. Enim, quam? Repudiandae",
  bgColor: "#2dcc6f",
};

const App = () => {
  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200 overflow-hidden">
      <Navbar />
      <Hero />
      <Category />
      <Category2 />
      <Services />
      <Banner data={BannerData} />
      <Products />
      <Banner data={BannerData2} />
      <Blogs />
      <Partners />
    </div>
  );
};

export default App;
