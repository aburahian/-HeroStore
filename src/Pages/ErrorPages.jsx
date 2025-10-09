import React from "react";
import { Link } from "react-router";
import Navbar from "../Component/Navbar/Navbar";
import Footer from "../Component/Footer/Footer";

const ErrorPages = () => {
  return (
    <>
    <Navbar></Navbar>
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-6xl font-bold mb-4 text-red-500">404</h1>
        <p className="text-xl mb-6">Oops! Page not found.</p>
      </div>
      <Footer></Footer>
    </>
  );
};

export default ErrorPages;
