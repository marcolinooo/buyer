// src/components/ChatSidebar.js
import React, { useState } from "react";

function ChatSidebar({ isOpen, onClose }) {
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Lista delle chat (di default solo Assistente)
  const chats = [
    {
      id: 1,
      name: "Assistente",
      defaultMessages: [
        { sender: "assistant", text: "Ciao! Come posso aiutarti oggi?" },
      ],
    },
    // puoi aggiungere altre chat qui
  ];

  const handleSelectChat = (chat) => {
    setActiveChat(chat);
    setMessages(chat.defaultMessages);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = { sender: "user", text: input };
    const updatedMessages = [...messages, newMessage];

    // Aggiorna lo stato messaggi
    setMessages(updatedMessages);
    setInput("");

    // Simula risposta assistente (qui puoi integrare API backend/ChatGPT)
    setTimeout(() => {
      const assistantMessage = {
        sender: "assistant",
        text: "Risposta automatica dall'assistente AI...",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed top-0 right-0 h-full w-80 bg-white/95 backdrop-blur-md shadow-lg transform transition-transform translate-x-0 z-50 flex flex-col">
      <div className="flex justify-between items-center p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold">Chat</h2>
        <button
          onClick={onClose}
          className="text-gray-600 hover:text-gray-900 font-bold"
        >
          X
        </button>
      </div>

      {!activeChat ? (
        // Lista chat
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => handleSelectChat(chat)}
              className="w-full text-left p-3 bg-purple-600 text-white rounded-xl shadow-md hover:bg-purple-700 transition"
            >
              {chat.name}
            </button>
          ))}
        </div>
      ) : (
        // Chat attiva
        <div className="flex-1 flex flex-col p-4">
          <button
            className="mb-4 text-sm text-purple-600 hover:underline"
            onClick={() => setActiveChat(null)}
          >
            ← Torna alla lista chat
          </button>

          <div className="flex-1 overflow-y-auto flex flex-col gap-3 mb-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-3 rounded-xl max-w-[70%] ${
                  msg.sender === "user"
                    ? "self-end bg-purple-600 text-white"
                    : "self-start bg-gray-200 text-gray-800"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border border-gray-300 rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
              placeholder="Scrivi un messaggio..."
            />
            <button
              onClick={handleSend}
              className="bg-purple-600 text-white px-4 rounded-xl hover:bg-purple-700 transition"
            >
              Invia
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatSidebar;
