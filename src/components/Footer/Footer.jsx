import React from "react";
import {
  FaLocationArrow,
  FaMobileAlt,
  FaFacebook,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";
import { HashLink as Link } from "react-router-hash-link";

const FooterLinks = [
  { title: "Home", link: "/#home" },
  { title: "About", link: "/about" },
  { title: "Contact", link: "/contact" },
  { title: "Blog", link: "/#blog" },
];

const SocialLinks = [
  {
    icon: <FaInstagram className="text-2xl hover:text-primary duration-300" />,
    link: "https://www.instagram.com/",
  },
  {
    icon: <FaFacebook className="text-2xl hover:text-primary duration-300" />,
    link: "https://www.facebook.com/",
  },
  {
    icon: <FaLinkedin className="text-2xl hover:text-primary duration-300" />,
    link: "https://www.linkedin.com/in/roman-filippov-76220933b/",
  },
];

const Footer = () => {
  return (
    <div className="dark:bg-gray-950">
      <div className="container">
        <div className="grid md:grid-cols-4 pb-20 pt-5">
          {/* 1. Company details */}
          <div className="py-8 px-4">
            <Link
              to="/#home"
              smooth
              className="text-primary font-semibold tracking-widest text-2xl uppercase sm:text-3xl"
            >
              Roman's Shop
            </Link>
            <p className="text-gray-600 dark:text-white/70 lg:pr-24 pt-3">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Alias
              aut repellendus dolores
            </p>
            <p className="text-gray-500 mt-4">Made by Roman</p>
            <a
              href="https://github.com/rommill"
              target="_blank"
              className="inline-block bg-primary/90 hover:bg-primary text-white py-2 px-4 mt-4 text-sm rounded-full 
              transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Visit my Github
            </a>
          </div>

          {/* 2. Footer Links  */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 md:pl-10 col-span-2">
            {/* 2a. Important Links */}
            <div className="py-8 px-4">
              <h1 className="text-xl font-bold sm:text-left mb-3">
                Important Links
              </h1>
              <ul className="space-y-3">
                {FooterLinks.map((data) => (
                  <li key={data.title}>
                    <Link
                      to={data.link}
                      smooth={data.link.startsWith("/#")}
                      className="text-gray-600 dark:text-gray-200 hover:dark:text-white hover:text-black 
                      duration-300 hover:font-bold"
                    >
                      {data.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2b. Quick Links */}
            <div className="py-8 px-4">
              <h1 className="text-xl font-bold sm:text-left mb-3">
                Quick Links
              </h1>
              <ul className="space-y-3">
                {FooterLinks.map((data) => (
                  <li key={data.title}>
                    <Link
                      to={data.link}
                      smooth={data.link.startsWith("/#")}
                      className="text-gray-600 dark:text-gray-200 hover:dark:text-white hover:text-black 
                      duration-300 hover:font-bold"
                    >
                      {data.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="py-8 px-4">
            <h1 className="text-xl font-bold sm:text-left mb-3">Contact</h1>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <FaLocationArrow className="text-primary" />
                <p className="text-gray-600 dark:text-white/70">
                  Tallinn, Estonia
                </p>
              </div>
              <div className="flex items-center gap-3">
                <FaMobileAlt className="text-primary" />
                <p className="text-gray-600 dark:text-white/70">+372 5555555</p>
              </div>
              <div className="flex items-center gap-4 mt-6">
                {SocialLinks.map((data, index) => (
                  <a
                    key={index}
                    href={data.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-white/70"
                  >
                    {data.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
