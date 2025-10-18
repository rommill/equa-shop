import React from "react";
import Hero from "../components/Hero/Hero.jsx";
import Category from "../components/Category/Category.jsx";
import Category2 from "../components/Category/Category2.jsx";
import Services from "../components/Services/Services.jsx";
import Banner from "../components/Banner/Banner.jsx";
import Products from "../components/Products/Products.jsx";
import Blogs from "../components/Blogs/Blogs.jsx";
import Partners from "../components/Partners/Partners.jsx";
import Footer from "../components/Footer/Footer.jsx";
import tvset from "../assets/category/tvset.png";
import applewatch from "../assets/category/applewatch.png";

const BannerData = {
  discount: "30% OFF",
  title: "Fine Smile",
  date: "10 Nov to 20 Nov",
  image: tvset,
  title2: "True Colors",
  title3: "Winter Sale",
  title4:
    "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident illum obcaecati reiciendis earum necessitibus. Enim, quam? Repudiandae",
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
    "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident illum obcaecati reiciendis earum necessitatis. Enim, quam? Repudiandae",
  bgColor: "#2dcc6f",
};

const Home = ({ handleOrderPopup, searchTerm }) => {
  return (
    <main className="pt-16">
      <Hero handleOrderPopup={handleOrderPopup} />
      <Category />
      <Category2 />
      <Services />
      <Banner data={BannerData} />
      <Products searchTerm={searchTerm} />
      <Banner data={BannerData2} />
      <Blogs />
      <Partners />
      <Footer />
    </main>
  );
};

export default Home;
