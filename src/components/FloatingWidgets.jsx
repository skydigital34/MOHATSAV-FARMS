import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Images, ArrowLeft } from 'lucide-react';

export default function FloatingWidgets({ showContent, onNavigate, currentView = 'landing' }) {
  const whatsappUrl = "https://wa.me/919994157721?text=Hi%20Mahotsav%20Farms,%20I%20would%20like%20to%20inquire%20about%20booking%20your%20venue%20for%20an%20upcoming%20event.";
  const callUrl = "tel:+919994157721";

  const handleGalleryClick = () => {
    if (onNavigate) {
      if (currentView === 'gallery') {
        onNavigate('home');
      } else {
        onNavigate('gallery');
      }
    }
  };

  return (
    <AnimatePresence>
      {showContent && (
        <motion.div 
          className="floating-widgets-container"
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.8 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        >
          {/* Gallery Button - Placed ABOVE WhatsApp Button */}
          <button 
            type="button"
            onClick={handleGalleryClick}
            className={`floating-btn gallery-float-btn ${currentView === 'gallery' ? 'active-gallery' : ''}`}
            title={currentView === 'gallery' ? "Back to Main Site" : "View Photo Gallery"}
            aria-label={currentView === 'gallery' ? "Back to Main Site" : "View Photo Gallery"}
          >
            {currentView === 'gallery' ? (
              <>
                <ArrowLeft size={19} />
                <span className="floating-label">Back to Site</span>
              </>
            ) : (
              <>
                <div className="floating-gallery-icon-wrap">
                  <Images size={19} />
                  <span className="floating-pulse-badge"></span>
                </div>
                <span className="floating-label">Photo Gallery</span>
              </>
            )}
          </button>

          {/* WhatsApp Button */}
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-btn whatsapp-btn"
            title="Chat on WhatsApp"
            aria-label="WhatsApp Inquiry"
          >
            <MessageCircle size={22} fill="currentColor" />
            <span className="floating-label">WhatsApp Us</span>
          </a>

          {/* Call Button */}
          <a 
            href={callUrl}
            className="floating-btn call-btn"
            title="Call Event Manager"
            aria-label="Call Event Manager"
          >
            <Phone size={20} />
            <span className="floating-label">+91 99941 57721</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
