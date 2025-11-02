import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '15551234567';
  const defaultMessage = 'Hi! I would like to learn more about your services.';

  const openWhatsApp = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        {isOpen && (
          <div className="mb-4 bg-white rounded-2xl shadow-2xl p-6 w-80 animate-fade-in">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-[#0A2540] text-lg">Chat with us!</h3>
                <p className="text-sm text-gray-600">Typically replies within minutes</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-700 mb-2">
                Hi there! How can we help you today?
              </p>
              <p className="text-xs text-gray-500">
                Click below to start a WhatsApp conversation
              </p>
            </div>

            <button
              onClick={openWhatsApp}
              className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300"
            >
              <MessageCircle size={20} />
              Start Chat on WhatsApp
            </button>

            <div className="mt-3 text-center">
              <p className="text-xs text-gray-500">
                Available Mon-Fri, 9AM-6PM EST
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110"
          aria-label="WhatsApp Chat"
        >
          {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
        </button>
      </div>
    </>
  );
};

export default WhatsAppButton;
