import React, { useState } from 'react';
import { XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

function SettingsSidebar({ isOpen, onClose }) {
  const [openSection, setOpenSection] = useState(null);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className={`fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-purple-500 via-pink-400 to-orange-400 text-white transform transition-transform ${isOpen ? "translate-x-0" : "-translate-x-full"} z-50 shadow-2xl`}>
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-white/50">
        <h2 className="text-xl font-bold">Impostazioni</h2>
        <button onClick={onClose} className="text-white hover:text-gray-200">
          <XMarkIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Sezioni */}
      <div className="p-4 flex flex-col gap-4">
        {/* Profilo */}
        <div>
          <button
            onClick={() => toggleSection('profile')}
            className="w-full flex justify-between items-center p-3 rounded-xl bg-white/20 hover:bg-white/30 transition"
          >
            <span>Profilo</span>
            <ChevronDownIcon className={`w-5 h-5 transform transition ${openSection === 'profile' ? 'rotate-180' : ''}`} />
          </button>
          {openSection === 'profile' && (
            <div className="p-3 mt-2 bg-white/20 rounded-xl flex flex-col gap-2">
              <button className="hover:bg-white/30 rounded-lg p-2 transition">Modifica Nome</button>
              <button className="hover:bg-white/30 rounded-lg p-2 transition">Cambia Email</button>
              <button className="hover:bg-white/30 rounded-lg p-2 transition">Cambia Password</button>
            </div>
          )}
        </div>

        {/* Annunci */}
        <div>
          <button
            onClick={() => toggleSection('ads')}
            className="w-full flex justify-between items-center p-3 rounded-xl bg-white/20 hover:bg-white/30 transition"
          >
            <span>Annunci</span>
            <ChevronDownIcon className={`w-5 h-5 transform transition ${openSection === 'ads' ? 'rotate-180' : ''}`} />
          </button>
          {openSection === 'ads' && (
            <div className="p-3 mt-2 bg-white/20 rounded-xl flex flex-col gap-2">
              <button className="hover:bg-white/30 rounded-lg p-2 transition">Crea Nuovo Annuncio</button>
              <button className="hover:bg-white/30 rounded-lg p-2 transition">Gestisci Annunci</button>
            </div>
          )}
        </div>

        {/* Notifiche */}
        <div>
          <button
            onClick={() => toggleSection('notifications')}
            className="w-full flex justify-between items-center p-3 rounded-xl bg-white/20 hover:bg-white/30 transition"
          >
            <span>Notifiche</span>
            <ChevronDownIcon className={`w-5 h-5 transform transition ${openSection === 'notifications' ? 'rotate-180' : ''}`} />
          </button>
          {openSection === 'notifications' && (
            <div className="p-3 mt-2 bg-white/20 rounded-xl flex flex-col gap-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} className="accent-pink-400" />
                Ricevi notifiche email
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} className="accent-purple-500" />
                Modalità scura
              </label>
            </div>
          )}
        </div>

        {/* Privacy */}
        <div>
          <button
            onClick={() => toggleSection('privacy')}
            className="w-full flex justify-between items-center p-3 rounded-xl bg-white/20 hover:bg-white/30 transition"
          >
            <span>Privacy</span>
            <ChevronDownIcon className={`w-5 h-5 transform transition ${openSection === 'privacy' ? 'rotate-180' : ''}`} />
          </button>
          {openSection === 'privacy' && (
            <div className="p-3 mt-2 bg-white/20 rounded-xl flex flex-col gap-2">
              <button className="hover:bg-white/30 rounded-lg p-2 transition">Gestisci dati personali</button>
              <button className="hover:bg-white/30 rounded-lg p-2 transition">Elimina account</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SettingsSidebar;
