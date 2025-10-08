import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-black text-white py-8 pl-4">
        <div className=" flex justify-center  items-center space-x-2.5 md:space-x-16">
          <a className="bg-white text-black p-3 rounded-full hover:bg-gray-700 hover:text-white transition">
            <Facebook></Facebook>
          </a>
          <a className="bg-white text-black p-3 rounded-full hover:bg-gray-700 hover:text-white transition">
            <Instagram></Instagram>
          </a>
          <a className="bg-white text-black p-3 rounded-full hover:bg-gray-700 hover:text-white transition">
            <Twitter></Twitter>
          </a>
          <a className="bg-white text-black p-3 rounded-full hover:bg-gray-700 hover:text-white transition">
            <Youtube></Youtube>
          </a>
          <a className="bg-white text-black p-3 rounded-full hover:bg-gray-700 hover:text-white transition">
            <Linkedin></Linkedin>
          </a>
        </div>
        <div className="mt-9">
          <ul className="flex justify-center space-x-6 mb-4 text-sm">
            <li>
              <a href="#" className="hover:text-gray-400">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-400">
                News
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-400">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-400">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-400">
                Our Team
              </a>
            </li>
          </ul>
        </div>
      </footer>
      <div className="bg-[#0a0a0a] py-3 text-center text-white text-xs">
        <p>
          Copyright © {new Date().getFullYear()} | Designed by{" "}
          <span className=" font-semibold">Abu Rahian</span>
        </p>
      </div>
    </div>
  );
};

export default Footer;
