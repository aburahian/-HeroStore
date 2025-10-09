import React, { useState } from "react";
import useAppData from "../Hook/useAppData";
import AppCards from "./AppCards";
import Loader from "../Component/Loader/Loader";

const App = () => {
  const { appData, loading, error } = useAppData();
  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchLoading(true);
    setTimeout(() => {
      setSearch(value);
      setSearchLoading(false);
    }, 300);
  };
  const trim = search.trim().toLocaleLowerCase();
  if (loading) return <Loader></Loader>;
  if (error) return <p className="text-center py-10 text-red-600">{error}</p>;
  const searchApp = trim
    ? appData?.filter((app) => app?.title?.toLocaleLowerCase().includes(trim))
    : appData;
  return (
    <div className=" bg-[#e0dfdf] pb-7">
      <div className="max-w-7xl mx-auto">
        <div className="text-center pt-11 ">
          <h1 className="text-5xl font-bold mb-5">Our All Applications</h1>
          <p className="text-[#627382] mb-5">
            Explore All Apps on the Market developed by us. We code for
            Millions.
          </p>
        </div>
        <div className="flex justify-between items-center my-7">
          <h1 className="text-xl font-medium">
            (<span>{searchApp.length}</span>) Apps Found
          </h1>
          <div>
            <label className="input">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input
                value={search}
                onChange={(e) => handleSearch(e)}
                type="search"
                required
                placeholder="Search"
              />
            </label>
          </div>
        </div>

        {searchLoading ? (
          <Loader />
        ) : (
          <div className="grid md:grid-cols-4 gap-4 mx-7">
            {searchApp.length === 0 ? (
              <p className="col-span-full text-center text-3xl font-bold text-gray-600">
                No App Found
              </p>
            ) : (
              searchApp.map((app) => <AppCards key={app.id} app={app} />)
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
