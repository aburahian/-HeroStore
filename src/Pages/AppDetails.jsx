import React, { useState } from "react";
import { useParams } from "react-router";
import useAppData from "../Hook/useAppData";
import { Download, Star, MessageSquare } from "lucide-react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { updatedInstallationData } from "../utils/localData";
import Loader from "../Component/Loader/Loader";

const AppDetails = () => {
  const { id } = useParams();
  const { appData, loading } = useAppData();
  const [installed, setInstalled] = useState(false);
  const app = appData.find((ap) => String(ap.id) === id);

  if (loading) return <Loader></Loader>;
  if (!app && !loading)
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <h2 className="text-2xl font-bold mb-2 text-red-500">App Not Found</h2>
        <p className="text-gray-500">
          The app you are looking for does not exist.
        </p>
        <Link to="/" className="mt-4 text-blue-500 underline">
          Go Back
        </Link>
      </div>
    );

  const {
    image,
    title,
    downloads,
    reviews,
    size,
    description,
    companyName,
    ratingAvg,
    ratings,
  } = app || {};
  const handleInstall = () => {
    setInstalled(true);
    updatedInstallationData(app);
  };
  return (
    <div className="bg-[#e0dfdf] px-3">
      <div className="max-w-7xl mx-auto pb-8">
        <div className=" p-6 space-y-8 pt-6 border-b ">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <img
              src={image}
              alt={title}
              className="w-34 h-34  object-contain bg-gray-100 p-3"
            />
            <div className="flex-1  ">
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              <p className="text-gray-600 text-sm border-b pb-5">
                Developed by{" "}
                <a href="#" className="text-blue-600 font-medium">
                  {companyName}
                </a>
              </p>

              <div className="flex flex-wrap items-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <Download className="text-green-600" />
                  <span className="text-gray-700 font-semibold">
                    {downloads}+
                  </span>
                  <p className="text-gray-500 text-sm">Downloads</p>
                </div>

                <div className="flex items-center gap-2">
                  <Star className="text-yellow-500" />
                  <span className="text-gray-700 font-semibold">
                    {ratingAvg}
                  </span>
                  <p className="text-gray-500 text-sm">Average Rating</p>
                </div>

                <div className="flex items-center gap-2">
                  <MessageSquare className="text-purple-500" />
                  <span className="text-gray-700 font-semibold">{reviews}</span>
                  <p className="text-gray-500 text-sm">Total Reviews</p>
                </div>
              </div>

              <button
                onClick={() => handleInstall()}
                disabled={installed}
                className="mt-4 px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
              >
                {installed ? "Installed" : "Install Now"} ({size} MB)
              </button>
            </div>
          </div>
        </div>
        <div className="my-7 border-b">
          <h3 className="text-xl font-semibold mb-2">Ratings</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              layout="vertical"
              data={ratings}
              margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
            >
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={60} />
              <Tooltip />
              <Bar dataKey="count" fill="#f59e0b" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div >
          <h3 className="text-xl font-semibold mb-2">Description</h3>
          <p className="text-gray-700 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
