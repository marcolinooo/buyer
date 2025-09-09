import React from 'react';
import { useNavigate } from 'react-router-dom';


function ProfileSidebar({ isOpen, onClose,isSeller }) {
   const navigate = useNavigate();
  return (
    <div className={`fixed top-0 right-0 h-full w-80 bg-white/95 backdrop-blur-md shadow-lg transform transition-transform ${isOpen ? "translate-x-0" : "translate-x-full"} z-50`}>
      <div className="flex justify-between items-center p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold">Profilo</h2>
        <button onClick={onClose} className="text-gray-600 hover:text-gray-900 font-bold">X</button>
      </div>

      <div className="p-6 flex flex-col items-center gap-4">
        {/* Foto profilo */}
        <div className="w-24 h-24 rounded-full bg-gray-300"></div>

        {/* Dati base */}
        <h3 className="text-lg font-semibold">Nome Cognome</h3>
        <p className="text-gray-600">email@example.com</p>
        <p className="text-gray-600">Dati del profilo</p>

        {/* Qui poi puoi aggiungere bottoni tipo modifica profilo ecc */}
        <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-xl font-semibold shadow-md hover:bg-purple-700 transition">
          Modifica profilo
        </button>
        {/* SOLO PER VENDITORE */}
        {isSeller && (
          <button
            onClick={() => {
              onClose();
              navigate('/seller/ads');
            }}
            className="mt-2 w-full bg-green-600 text-white py-2 rounded-xl font-semibold shadow-md hover:bg-green-700 transition"
          >
            I tuoi annunci
          </button>
        )}
      </div>
    </div>
  );
}

export default ProfileSidebar;
