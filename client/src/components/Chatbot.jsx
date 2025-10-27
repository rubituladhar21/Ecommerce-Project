import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Draggable from "react-draggable";
import { FaCommentDots } from "react-icons/fa";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Draggable handle=".chat-handle">
      <div className="fixed bottom-8 right-8 z-40">
        {/* Draggable Chatbot Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="chat-handle bg-gradient-to-r from-teal-400 to-teal-600 text-white p-4 rounded-full shadow-lg hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-teal-300 transform transition-all duration-300 hover:scale-110"
          aria-label="Toggle chatbot"
        >
          <FaCommentDots size={24} />
        </button>

        {/* Chat Window */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="absolute bottom-20 right-0 w-80 h-96 bg-white p-4 rounded-lg shadow-2xl border border-gray-200 overflow-hidden"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", stiffness: 250, damping: 25 }}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-800">Chat Support</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                  aria-label="Close chatbot"
                >
                  ✕
                </button>
              </div>
              <iframe
                width="100%"
                height="90%"
                allow="microphone;"
                src="https://console.dialogflow.com/api-client/demo/embedded/e632fdf7-0ea5-4daf-964d-91855ca562fd"
                title="Chatbot"
                className="rounded-lg"
              ></iframe>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Draggable>
  );
};

export default Chatbot;
