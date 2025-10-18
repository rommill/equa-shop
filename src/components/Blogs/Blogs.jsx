import React from "react";
import Heading from "../Shared/Heading";
import { FaCalendarAlt } from "react-icons/fa";

import blogImage1 from "../../assets/category/blogImage1.webp";
import blogImage2 from "../../assets/category/blogImage2.jpg";
import blogImage3 from "../../assets/category/blogImage3.webp";

const BlogData = [
  {
    title: "How to choose a perfect smartwatch",
    subtitle:
      "minima facere deserunt vero illo beatae deleniti eius dolores consequuntur, eligendi corporis maiores molestiae laudantium. Porro?",
    published: "Jan 20, 2025 by Bob",
    image: blogImage1,
    aosDelay: "0",
  },
  {
    title: "How to choose perfect gadgets",
    subtitle:
      "minima facere deserunt vero illo beatae deleniti eius dolores consequuntur, eligendi corporis maiores molestiae laudantium. Porro?",
    published: "Feb 20, 2025 by John",
    image: blogImage2,
    aosDelay: "200",
  },
  {
    title: "How to choose perfect VR-headset",
    subtitle:
      "minima facere deserunt vero illo beatae deleniti eius dolores consequuntur, eligendi corporis maiores molestiae laudantium. Porro?",
    published: "June 20, 2025 by David",
    image: blogImage3,
    aosDelay: "400",
  },
];

const Blogs = () => {
  const primaryColorClass = "text-red-500";

  return (
    <div id="blog" className="py-10">
      <div className="container mx-auto">
        {/* Header section */}
        <Heading title="Recent News" subtitle={"Explore Our Blogs"} />
      </div>

      {/* Blog section */}
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 gap-y-8 sm:gap-4 md:gap-7">
          {BlogData.map((data, index) => (
            <div
              data-aos="fade-up"
              data-aos-delay={data.aosDelay}
              key={index}
              className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden 
                         transition-all duration-500 hover:shadow-2xl"
            >
              {/* image section */}
              <div className="overflow-hidden">
                <img
                  src={data.image}
                  alt={data.title}
                  className="w-full h-[200px] object-cover 
                             transition-all duration-500 hover:scale-110 rounded-2xl"
                />
              </div>

              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <FaCalendarAlt className={primaryColorClass} />
                  <p>{data.published}</p>
                </div>

                <h1
                  className="text-xl font-bold dark:text-white line-clamp-2 
                               hover:text-red-600 cursor-pointer"
                >
                  {data.title}
                </h1>

                <p className="text-gray-600 dark:text-gray-400 line-clamp-3 text-sm">
                  {data.subtitle}
                </p>
                <a
                  href="https://www.google.com"
                  target="_blank"
                  className={`text-sm font-semibold hover:underline block pt-2 ${primaryColorClass}`}
                >
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
