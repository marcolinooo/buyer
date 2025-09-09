// src/pages/SellerDashboard.js
import React, { useState } from 'react';
import Header from '../components/Header';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

function SellerDashboard() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('cantina');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [availability, setAvailability] = useState('');
  const [promotion, setPromotion] = useState('');
  const [images, setImages] = useState([]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImages(files.map(file => URL.createObjectURL(file)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ title, category, description, price, availability, promotion, images });
    alert('Annuncio salvato (demo)');
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 relative">
      
      {/* Header sempre in cima */}
      <Header />

      {/* Freccia indietro */}
      <button 
        onClick={() => navigate(-1)} 
        className="absolute top-20 left-6 bg-white p-2 rounded-full hover:bg-gray-200 transition z-50"
      >
        <ArrowLeftIcon className="w-6 h-6 text-black" />
      </button>

      {/* Titolo */}
      <h1 className="text-4xl font-bold text-white mb-8 text-center drop-shadow-lg mt-24">
        Inserisci un nuovo annuncio
      </h1>

      {/* Form */}
      <form 
        onSubmit={handleSubmit} 
        className="bg-white/90 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-lg max-w-4xl mx-auto flex flex-col gap-6"
      >
        {/* Titolo */}
        <input
          type="text"
          placeholder="Titolo annuncio"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          required
        />

        {/* Categoria */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        >
          <option value="cantina">Cantina</option>
          <option value="stanza">Stanza</option>
          <option value="orto">Orto</option>
          <option value="garage">Garage</option>
        </select>

        {/* Descrizione */}
        <textarea
          placeholder="Descrizione dettagliata"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition resize-none h-32"
          required
        />

        {/* Prezzo */}
        <input
          type="number"
          placeholder="Prezzo (€ per ora)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          required
        />

        {/* Disponibilità */}
        <input
          type="text"
          placeholder="Disponibilità (giorni/orari)"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />

        {/* Promozione */}
        <input
          type="text"
          placeholder="Promozione (opzionale)"
          value={promotion}
          onChange={(e) => setPromotion(e.target.value)}
          className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />

        {/* Upload immagini */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">Carica immagini</label>
          <input
            type="file"
            multiple
            onChange={handleImageUpload}
            className="p-2 rounded-lg border border-gray-300"
          />
          <div className="flex gap-2 mt-2 overflow-x-auto">
            {images.map((img, idx) => (
              <img 
                key={idx} 
                src={img} 
                alt={`Preview ${idx}`} 
                className="w-24 h-24 object-cover rounded-lg border border-gray-200 shadow-sm"
              />
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="mt-4 w-full bg-purple-600 text-white py-3 rounded-xl font-semibold shadow-md hover:bg-purple-700 transition transform hover:scale-105"
        >
          Salva annuncio
        </button>
      </form>
    </div>
  );
}

export default SellerDashboard;
