import React from "react";
import Banner from "../Component/Banner/Banner";
import useAppData from "../Hook/useAppData";
import AppCards from "./AppCards";
import { Link } from "react-router";
import Loader from "../Component/Loader/Loader";

const Home = () => {
  const { appData, loading, error } = useAppData();
  const sliceAppData = appData?.slice(0, 8);
    if (loading) return <Loader></Loader>
  if (error) return <p className="text-center py-10 text-red-600">{error}</p>;

  return (
    <div>
      <Banner></Banner>
      <div className="max-w-7xl mx-auto bg-[#e0dfdf] ">
        <div className="text-center pt-11 ">
          <h1 className="text-5xl font-bold mb-5">Trending Apps</h1>
          <p className="text=[#627382] mb-5">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-8 mx-7">
          {sliceAppData.map((app) => (
            <AppCards key={app.id} app={app}></AppCards>
          ))}
        </div>
        <div className=" flex justify-center items-center mt-8 pb-8 ">
         <Link to={'/app'}>
           <button
            className="btn text-xl font-medium bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
          >
            See All
          </button>
         </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
