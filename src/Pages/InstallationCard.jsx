import { Download, Star } from "lucide-react";
import React from "react";

const InstallationCard = ({ app,handleUninstall }) => {
  
  const { image, title, downloads, ratingAvg, size ,id} = app;

  return (
    <div className="bg-white p-3.5 rounded-xl space-y-3 mt-9">
      <div className="flex  flex-col md:flex-row   justify-between items-center">
        <div className="flex gap-4">
          <div className="">
            <img className="w-14 h-14" src={image} />
          </div>
          <div>
            <div>
              <h1 className="text-xl font-medium">{title}</h1>
            </div>
            <div className="flex gap-4">
              <p className="text-green-600 flex">
                <Download></Download>
                {downloads}
              </p>
              <p className="text-yellow-500 flex">
                <Star></Star>
                {ratingAvg}
              </p>
              <p>{size} mb</p>
            </div>
          </div>
        </div>
        <div>
          <button onClick={()=>handleUninstall(id)} className="btn bg-[#00D390]">Uninstall</button>
        </div>
      </div>
    </div>
  );
};

export default InstallationCard;
