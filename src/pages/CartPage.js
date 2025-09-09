import React from 'react';
import Header from '../components/Header';

function CartPage({ cartItems }) {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 p-6 md:p-10">
      <Header />

      <h1 className="text-4xl font-bold text-white text-center mb-8 drop-shadow-lg">
        Il tuo Carrello
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-3">{item.name}</h2>
            <p className="text-gray-600 mb-4">€{item.price}</p>
            <button className="w-full bg-purple-600 text-white py-2 rounded-xl font-semibold shadow-md hover:bg-purple-700 transition transform hover:scale-105">
              Rimuovi
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button className="bg-green-600 text-white py-3 px-8 rounded-xl font-bold shadow-md hover:bg-green-700 transition transform hover:scale-105">
          Vai al pagamento
        </button>
      </div>
    </div>
  );
}

export default CartPage;
