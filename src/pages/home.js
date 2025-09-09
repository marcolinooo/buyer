import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-4">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg text-center">
        Benvenuto in ShareMySpace
      </h1>
      <p className="text-xl md:text-2xl mb-12 text-center drop-shadow-md">
        Affitta o metti a disposizione spazi inutilizzati vicino a te.
      </p>

      {/* Sezione scelta ruolo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 w-full max-w-3xl">
        {/* Login Venditore */}
        <Link to="/login/vendor">
          <button className="bg-white text-blue-600 font-semibold py-4 px-6 rounded-xl shadow-lg hover:bg-gray-100 transition transform hover:-translate-y-1 hover:scale-105 w-full">
            Accedi come Venditore
          </button>
        </Link>

        {/* Login Compratore */}
        <Link to="/login/buyer">
          <button className="bg-white text-pink-600 font-semibold py-4 px-6 rounded-xl shadow-lg hover:bg-gray-100 transition transform hover:-translate-y-1 hover:scale-105 w-full">
            Accedi come Compratore
          </button>
        </Link>

        {/* Registrazione Venditore */}
        <Link to="/register/vendor">
          <button className="bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:bg-blue-800 transition transform hover:-translate-y-1 hover:scale-105 w-full">
            Registrati come Venditore
          </button>
        </Link>

        {/* Registrazione Compratore */}
        <Link to="/register/buyer">
          <button className="bg-pink-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:bg-pink-700 transition transform hover:-translate-y-1 hover:scale-105 w-full">
            Registrati come Compratore
          </button>
        </Link>
      </div>

      <footer className="absolute bottom-4 text-sm opacity-80">
        &copy; 2025 ShareMySpace
      </footer>
    </div>
  );
}

export default Home;
