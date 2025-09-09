import React from 'react';
import Header from '../components/Header';

function Favorites() {
  // dati dummy per esempio
  const favoriteItems = [
    { id: 1, title: "Cantina in centro", price: 150 },
    { id: 2, title: "Garage spazioso", price: 200 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 p-6 md:p-10">
      <Header />

      <h1 className="text-3xl font-bold text-white mb-6 text-center drop-shadow-lg mt-28">
        I tuoi Preferiti
      </h1>

      <div className="grid gap-4 max-w-3xl mx-auto">
        {favoriteItems.length > 0 ? (
          favoriteItems.map(item => (
            <div
              key={item.id}
              className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg flex justify-between items-center"
            >
              <span className="font-semibold">{item.title}</span>
              <span className="text-purple-600 font-bold">€{item.price}</span>
            </div>
          ))
        ) : (
          <p className="text-white text-center">Non hai ancora aggiunto articoli ai preferiti.</p>
        )}
      </div>
    </div>
  );
}

export default Favorites;
