import React from "react";
import spinnerImg from "../../assets/logo.png"
const Loader = () => {
  return (
     <div className="flex justify-center items-center py-10">
      
      <h1 className="text-5xl flex">L<img
        src={spinnerImg}
        alt="Loading..."
        className="w-16 h-16 animate-spin"
      />ading...</h1>
    </div>
  );
};

export default Loader;
