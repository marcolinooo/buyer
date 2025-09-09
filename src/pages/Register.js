import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register({ role }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [bio, setBio] = useState('');
  const [photo, setPhoto] = useState(null);
  const [hasPartitaIVA, setHasPartitaIVA] = useState(false);
  const [partitaIVA, setPartitaIVA] = useState('');
  const [interessi, setInteressi] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Le password non coincidono!');
      return;
    }
    const formData = { name, email, password, bio, photo };
    if (role === 'vendor' && hasPartitaIVA) formData.partitaIVA = partitaIVA;
    if (role === 'buyer') formData.interessi = interessi;

    console.log(formData);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 w-full max-w-md overflow-y-auto">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800 drop-shadow-md">
          {role === 'vendor' ? 'Crea account Venditore' : 'Crea account Compratore'}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition transform hover:scale-105"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition transform hover:scale-105"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition transform hover:scale-105"
            required
          />

          <input
            type="password"
            placeholder="Conferma Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition transform hover:scale-105"
            required
          />

          {/* Dinamico: Vendor o Buyer */}
          {role === 'vendor' && (
            <>
              {/* Toggle Partita IVA */}
              <div className="flex items-center gap-4 mt-2">
                <label className="font-semibold text-gray-700">Hai partita IVA?</label>
                <button
                  type="button"
                  onClick={() => setHasPartitaIVA(!hasPartitaIVA)}
                  className={`px-4 py-1 rounded-full font-semibold transition ${
                    hasPartitaIVA
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                  }`}
                >
                  {hasPartitaIVA ? 'Sì' : 'No'}
                </button>
              </div>

              {/* Campo partita IVA solo se ha cliccato sì */}
              {hasPartitaIVA && (
                <input
                  type="text"
                  placeholder="Inserisci Partita IVA"
                  value={partitaIVA}
                  onChange={(e) => setPartitaIVA(e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition transform hover:scale-105"
                  required
                />
              )}

              <textarea
                placeholder="Crea una breve bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition transform hover:scale-105"
              />
              <input type="file" onChange={(e) => setPhoto(e.target.files[0])} className="mt-2" />
            </>
          )}

          {role === 'buyer' && (
            <textarea
              placeholder="Cosa ti interessa comprare?"
              value={interessi}
              onChange={(e) => setInteressi(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition transform hover:scale-105"
            />
          )}

          <button
            type="submit"
            className="bg-purple-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:bg-purple-700 transition transform hover:-translate-y-1 hover:scale-105"
          >
            Registrati
          </button>
        </form>

        <p className="text-center text-gray-500 mt-4">
          Hai già un account?{' '}
          <Link to={role === 'vendor' ? '/login/vendor' : '/login/buyer'} className="text-purple-600 hover:underline">
            Accedi
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
