import React, { useState } from "react";

import InstallationCard from "./InstallationCard";

import { toast } from "react-toastify";
import { loadInstallationData } from "../utils/localData,js";
import { removeFromInstallation } from "../utils/localData,js";

const Installation = () => {
  const [installation, setInstallation] = useState(() =>
    loadInstallationData()
  );
  const [sortOrder, setSortOrder] = useState("none");
  const sortedItem = (() => {
    if (sortOrder === "low") {
      return [...installation].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "high") {
      return [...installation].sort((a, b) => b.downloads - a.downloads);
    } else {
      return installation;
    }
  })();
  const handleUninstall = (id) => {
    removeFromInstallation(id);
    setInstallation((prv) => prv.filter((p) => p.id !== id));
    toast.success(` Uninstalled successfully!`);
  };

  return (
    <div className=" bg-[#e0dfdf] pb-7">
      <div className="max-w-7xl mx-auto">
        <div className="text-center pt-11 ">
          <h1 className="text-5xl font-bold mb-5">Your Installed Apps</h1>
          <p className="text-[$627382] mb-5">
            Explore All Trending Apps on the Market developed by us.
          </p>
        </div>
        <div className="flex justify-between items-center my-7">
          <h1 className="text-xl font-medium">
            (<span>{sortedItem.length}</span>) Apps Found
          </h1>
          <div>
            <label className="form-control w-full max-w-xs">
              <select
                className="select select-bordered"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="none">Sort by download</option>
                <option value="low">Low-High</option>
                <option value="high">High-Low</option>
              </select>
            </label>
          </div>
        </div>
        <div>
          {sortedItem.map((app) => (
            <InstallationCard
              key={app.id}
              app={app}
              handleUninstall={handleUninstall}
            ></InstallationCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Installation;
