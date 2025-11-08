"use client";

import React, { useState, useRef, useEffect } from "react";

// --- Chat Icon ---
const ChatIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm an AI assistant. How can I help you find resources today?",
      sender: "bot",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // --- Scrolls to bottom automatically ---
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  // --- Chatbot toggle ---
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // --- Custom AI Responses ---
  const getBotResponse = (input) => {
    const lower = input.toLowerCase();

    // 🏠 Housing Help Prompt
    if (lower.includes("help with housing") || lower.includes("housing help")) {
      return `Got it — you’re looking for housing help. Could you please share your ZIP code and your yearly income? 
That’ll help me find the right housing support programs in your area.`;
    }

    // 📍 ZIP Code + Income Follow-up
    if (
      lower.includes("zip") ||
      (lower.match(/\b\d{5}\b/) && lower.includes("year"))
    ) {
      return `Thank you for sharing that! Based on your ZIP code and income, you can explore the following housing support links:

🏠 State and Local Housing Resources: https://www.hud.gov/states
🏡 HUD Home-Buying Guide: https://www.hud.gov/topics/buying_a_home
💰 FHA-Approved Lenders: https://www.hud.gov/program_offices/housing/sfh/lender/lenderlist

I hope these resources help you find the housing support you need. 💙`;
    }

    // Default fallback for other prompts
    return "I can help with housing, food, safety, health, education, or jobs. Could you tell me which one you need help with?";
  };

  // --- Handle message send ---
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (inputValue.trim() === "" || isLoading) return;

    const userMessage = { text: inputValue, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate thinking delay
    setTimeout(() => {
      const botResponse = { text: getBotResponse(userMessage.text), sender: "bot" };
      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div>
      {/* Floating Chat Button */}
      <button
        onClick={toggleChat}
        className="fixed bottom-5 right-5 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 z-50"
        aria-label="Open chat"
      >
        <ChatIcon />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-5 w-80 h-96 bg-white rounded-lg shadow-2xl flex flex-col z-50 transition-all duration-300">
          {/* Header */}
          <div className="bg-indigo-600 text-white p-3 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">AI Resource Assistant</h3>
            <button onClick={toggleChat} className="text-white hover:text-gray-200">
              &times;
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-3 flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`rounded-lg px-3 py-2 max-w-xs whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-indigo-500 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-lg px-3 py-2 bg-gray-200 text-gray-500">
                  Typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-2 border-t border-gray-200">
            <div className="flex">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about resources..."
                className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black placeholder-gray-400"
                disabled={isLoading}
              />
              <button
                type="submit"
                className="bg-indigo-600 text-white px-4 rounded-r-md hover:bg-indigo-700 disabled:bg-indigo-300"
                disabled={isLoading}
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
