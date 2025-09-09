import React from 'react';

function CartSidebar({ cartItems = [], favoriteItems = [], onClose }) {
  return (
    <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-xl p-6 z-50 overflow-auto">
      <button onClick={onClose} className="mb-4 text-red-500 font-bold">Chiudi</button>

      <h2 className="text-xl font-bold mb-2">Carrello</h2>
      {cartItems.length === 0 ? <p>Carrello vuoto</p> :
        cartItems.map((item, index) => (
          <div key={index} className="border-b py-2">
            {item.name} - €{item.price}
          </div>
      ))}

      <h2 className="text-xl font-bold mt-6 mb-2">Preferiti</h2>
      {favoriteItems.length === 0 ? <p>Nessun preferito</p> :
        favoriteItems.map((item, index) => (
          <div key={index} className="border-b py-2">
            {item.name}
          </div>
      ))}

      <button 
        onClick={() => window.location.href='/cart'} 
        className="mt-6 w-full bg-purple-600 text-white py-2 rounded-xl font-semibold shadow-md hover:bg-purple-700 transition transform hover:scale-105">
        Vai al carrello
      </button>
    </div>
  );
}


export default CartSidebar;
