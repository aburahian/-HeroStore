import React from "react";
import appLogo from "../../assets/app.png";
import playLogo from "../../assets/play.png";
import hero from "../../assets/hero.png";
import { Link } from "react-router";
const Banner = () => {
  return (
    <div>
      <div className="bg-[#e0dfdf]">
        <div className="hero  pt-20">
          <div className="hero-content text-center">
            <div className="max-w-md">
              <h1 className="text-5xl font-bold">
                We Build <br/>
                <span className="text-[#632EE3]">Productive</span> Apps
              </h1>
              <p className="py-6">
                At <span className="text-xl font-bold">HeroStore</span> we craft
                innovative apps designed to make everyday life simpler, smarter,
                and more exciting.Our goal is to turn your ideas into digital
                experiences that truly make an impact.
              </p>
              <Link to={"https://play.google.com/store/games?hl=en"}>
                <button className="btn mr-8">
                <img src={playLogo} />
                Google Play
              </button>
              </Link>
              <Link to={"https://www.apple.com/app-store/"}>
                <button className="btn ">
                <img src={appLogo} />
                App Store
              </button>
              </Link>
              
            </div>
          </div>
        </div>
        <div>
          <div className=" flex justify-center items-center mt-10">
            <img src={hero} />
          </div>
          <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-center py-20">
            <h1 className="text-5xl font-bold text-white">
              Trusted by Millions, Built for You
            </h1>
            <div className="mt-5 md:flex justify-around items-center">
              <div className="space-y-3">
                <p className="text-white">Total Downloads</p>
                <p className="text-6xl font-extrabold text-white">29.6M</p>
                <p className="text-white">21% more than last month</p>
              </div>
              <div className="space-y-3">
                <p className="text-white">Total Reviews</p>
                <p className="text-6xl font-extrabold text-white">906K</p>
                <p className="text-white">46% more than last month</p>
              </div>
              <div className="space-y-3">
                <p className="text-white">Active Apps</p>
                <p className="text-6xl font-extrabold text-white">132+</p>
                <p className="text-white">21% more than last month</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
