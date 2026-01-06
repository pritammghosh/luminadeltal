import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppFab: React.FC = () => {
  const handleClick = () => {
    // Demo link
    window.open('https://wa.me/1234567890', '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105 hover:shadow-xl group flex items-center gap-2 pr-6"
      aria-label="Book on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
      <span className="font-medium text-sm hidden group-hover:inline-block transition-all duration-300">Book Appointment</span>
    </button>
  );
};