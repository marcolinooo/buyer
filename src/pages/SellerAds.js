// src/pages/SellerAds.js
import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function SellerAds() {
  const navigate = useNavigate();

  // dummy dati
  const ads = [
    { id: 1, title: "Affitto garage", price: 200, img: "https://via.placeholder.com/100" },
    { id: 2, title: "Cantina in centro", price: 150, img: "https://via.placeholder.com/100" },
  ];

  const earnings = 2300; // esempio guadagni fatti
  const maxEarnings = 5000;
  const progress = Math.min((earnings / maxEarnings) * 100, 100);

  // vendite annuali dummy per grafico
  const salesData = [
    { month: "Gen", vendite: 200 },
    { month: "Feb", vendite: 400 },
    { month: "Mar", vendite: 300 },
    { month: "Apr", vendite: 500 },
    { month: "Mag", vendite: 700 },
    { month: "Giu", vendite: 600 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 relative">
      {/* Header sempre attaccato */}
      <Header />

      {/* Freccia indietro */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-24 left-4 bg-white p-2 rounded-full shadow-md hover:bg-gray-200 transition"
      >
        <ArrowLeftIcon className="w-6 h-6 text-black" />
      </button>

      <div className="pt-32 px-6">
        <h1 className="text-3xl font-bold text-white mb-6 text-center drop-shadow-lg">
          I tuoi annunci
        </h1>

        {/* Barra guadagni */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg mb-8 max-w-3xl mx-auto">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Guadagni</h2>
          <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-400 to-green-600 h-5"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-3 text-gray-700 font-medium">
            €{earnings} <span className="text-gray-500">/ €{maxEarnings}</span>
          </p>
        </div>

        {/* Grafico vendite */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg mb-8 max-w-3xl mx-auto">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Andamento vendite
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="vendite" stroke="#8b5cf6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Lista annunci */}
        <div className="grid gap-4 max-w-3xl mx-auto">
          {ads.map((ad) => (
            <div
              key={ad.id}
              className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg flex items-center gap-4 hover:scale-[1.02] transition"
            >
              <img
                src={ad.img}
                alt={ad.title}
                className="w-20 h-20 rounded-xl object-cover border border-gray-200"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{ad.title}</h3>
                <p className="text-purple-600 font-bold">€{ad.price}</p>
              </div>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-purple-700 transition">
                Modifica
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SellerAds;
