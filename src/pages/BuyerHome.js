// src/pages/BuyerHome.js
import React, { useState } from 'react';
import Header from '../components/Header';
import { HeartIcon as OutlineHeartIcon, HeartIcon as SolidHeartIcon } from '@heroicons/react/24/outline';

function BuyerHome() {
  const [filter, setFilter] = useState('tutti');
  const [sort, setSort] = useState('prezzo-asc');

  const initialSpots = [
    { id: 1, name: 'Cantina in centro', category: 'cantina', price: 10, description: 'Piccola cantina disponibile 24h' },
    { id: 2, name: 'Stanza extra', category: 'stanza', price: 15, description: 'Camera singola con spazio libero' },
    { id: 3, name: 'Posto orto', category: 'orto', price: 8, description: 'Orto condiviso per hobby' },
    { id: 4, name: 'Garage grande', category: 'garage', price: 20, description: 'Garage spazioso per auto e attrezzi' },
  ];

  const [spots, setSpots] = useState(initialSpots);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (spot) => {
    if (favorites.find(fav => fav.id === spot.id)) {
      setFavorites(favorites.filter(fav => fav.id !== spot.id));
    } else {
      setFavorites([...favorites, spot]);
    }
  };

  const filteredSpots = spots
    .filter((spot) => filter === 'tutti' || spot.category === filter)
    .sort((a, b) => (sort === 'prezzo-asc' ? a.price - b.price : b.price - a.price));

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 px-2 md:px-4 pt-0">
      <Header />

      <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg mt-28">
        Spazi disponibili
      </h1>

      {/* Filtri */}
      <div className="flex flex-col md:flex-row md:justify-center items-center gap-4 mb-10 px-2 md:px-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-white bg-white/80 backdrop-blur-md shadow-md transition transform hover:scale-105"
        >
          <option value="tutti">Tutti</option>
          <option value="cantina">Cantina</option>
          <option value="stanza">Stanza</option>
          <option value="orto">Orto</option>
          <option value="garage">Garage</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-white bg-white/80 backdrop-blur-md shadow-md transition transform hover:scale-105"
        >
          <option value="prezzo-asc">Prezzo: basso → alto</option>
          <option value="prezzo-desc">Prezzo: alto → basso</option>
        </select>
      </div>

      {/* Card spazi */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 px-2 md:px-4">
        {filteredSpots.map((spot) => {
          const isFavorite = favorites.find(fav => fav.id === spot.id);
          return (
            <div
              key={spot.id}
              className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105 relative"
            >
              {/* Cuore per preferiti */}
              <button
                onClick={() => toggleFavorite(spot)}
                className="absolute top-4 right-4"
              >
                {isFavorite ? (
                  <SolidHeartIcon className="w-6 h-6 text-red-600 fill-current" />
                ) : (
                  <OutlineHeartIcon className="w-6 h-6 text-white stroke-2" />
                )}
              </button>

              <h2 className="text-2xl font-bold text-gray-800 mb-3">{spot.name}</h2>
              <p className="text-gray-600 mb-4">{spot.description}</p>
              <p className="font-bold text-gray-800 mb-4">€{spot.price} / ora</p>

              <button className="w-full bg-purple-600 text-white py-2 rounded-xl font-semibold shadow-md hover:bg-purple-700 transition transform hover:scale-105">
                Vedi Dettagli
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BuyerHome;
