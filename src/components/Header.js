import React, { useState } from 'react';
import { 
  UserCircleIcon, 
  ShoppingCartIcon, 
  LifebuoyIcon, 
  Cog6ToothIcon, 
  ChatBubbleLeftEllipsisIcon, 
  BuildingStorefrontIcon 
} from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import CartSidebar from './CartSidebar';
import ProfileSidebar from './ProfileSidebar';
import ChatSidebar from './ChatSidebar';
import SettingsSidebar from './SettingsSidebar';
import { HomeIcon } from '@heroicons/react/24/outline';
import { HeartIcon } from '@heroicons/react/24/outline';




function Header() {
  const navigate = useNavigate();

  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const cartItems = []; 
  const favoriteItems = [];
  const profileData = { name: "Nome Cognome", email: "email@example.com", foto: null };

  const toggleCart = () => {
    setCartOpen(!cartOpen);
    if (profileOpen) setProfileOpen(false);
    if (chatOpen) setChatOpen(false);
  };

  const toggleProfile = () => {
    setProfileOpen(!profileOpen);
    if (cartOpen) setCartOpen(false);
    if (chatOpen) setChatOpen(false);
  };

  const toggleChat = () => {
    setChatOpen(!chatOpen);
    if (cartOpen) setCartOpen(false);
    if (profileOpen) setProfileOpen(false);
  };

  const toggleSettings = () => {
    setSettingsOpen(!settingsOpen);
    if (cartOpen) setCartOpen(false);
    if (profileOpen) setProfileOpen(false);
    if (chatOpen) setChatOpen(false);
  };

  return (
    <>
      <header className="w-full flex justify-between items-center px-4 py-2 bg-white/70 backdrop-blur-md shadow-md sticky top-0 z-50">
        {/* Sinistra - Impostazioni */}
        <div className="flex items-center gap-4">
          <Cog6ToothIcon 
            className="w-6 h-6 text-gray-700 cursor-pointer" 
            onClick={toggleSettings} 
          />
        </div>

        {/* Destra */}
        <div className="flex items-center gap-4 md:gap-6">
          <LifebuoyIcon className="w-6 h-6 text-gray-700 cursor-pointer" />
          <button onClick={toggleCart}>
            <ShoppingCartIcon className="w-6 h-6 text-gray-700" />
          </button>
          <button onClick={toggleChat}>
            <ChatBubbleLeftEllipsisIcon className="w-6 h-6 text-gray-700" />
          </button>
           <button onClick={() => navigate('/favorites')}>
          <HeartIcon className="w-6 h-6 text-gray-700" />
        </button>
          {/* Logo venditore */}
          <button onClick={() => navigate('/seller/dashboard')}>
            <BuildingStorefrontIcon className="w-6 h-6 text-gray-700" />
          </button>
          <button onClick={toggleProfile}>
            <UserCircleIcon className="w-8 h-8 text-gray-700" />
          </button>
          <button 
  onClick={() => navigate('/buyer/home')} 
  className="w-6 h-6 text-gray-700 hover:text-purple-600 transition cursor-pointer"
  title="Home"
>
  <HomeIcon />
</button>
        </div>
      </header>

      {/* Overlay */}
      {(cartOpen || profileOpen || chatOpen || settingsOpen) && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => {
            setCartOpen(false);
            setProfileOpen(false);
            setChatOpen(false);
            setSettingsOpen(false);
          }}
        />
      )}
      

      {/* Sidebars */}
      {cartOpen && (
        <CartSidebar
          cartItems={cartItems}
          favoriteItems={favoriteItems}
          onClose={() => setCartOpen(false)}
        />
      )}
      {profileOpen && (
        <ProfileSidebar
          isOpen={profileOpen}
          profile={profileData}
          onClose={() => setProfileOpen(false)}
          isSeller={true} 
        />
      )}
      {chatOpen && (
        <ChatSidebar
          isOpen={chatOpen}
          onClose={() => setChatOpen(false)}
        />
      )}
      {settingsOpen && (
        <SettingsSidebar
          isOpen={settingsOpen}
          onClose={() => setSettingsOpen(false)}
        />
      )}
      
      {/* Puoi aggiungere SettingsSidebar simile alle altre */}
    </>
  );
}

export default Header;
