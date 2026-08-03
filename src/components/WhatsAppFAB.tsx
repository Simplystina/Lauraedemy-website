import { useState } from 'react'
import { WHATSAPP_LINK } from '../data/site'

export default function WhatsAppFAB() {
  const [isToolTipVisible, setIsToolTipVisible] = useState(true)

  return (
    <div className="whatsapp-fab-container" aria-label="WhatsApp Contact Floating Action Button">
      {isToolTipVisible && (
        <div className="whatsapp-fab-tooltip">
          <button 
            type="button" 
            className="whatsapp-fab-tooltip-close" 
            onClick={(e) => {
              e.stopPropagation()
              e.preventDefault()
              setIsToolTipVisible(false)
            }}
            aria-label="Dismiss message"
          >
            &times;
          </button>
          <div className="whatsapp-fab-tooltip-header">
            <span className="online-badge"></span>
            <strong>Lauraedemy Support</strong>
          </div>
          <p className="whatsapp-fab-tooltip-text">
            Hi there! 👋 Have questions about tutoring or classes? Chat with us on WhatsApp!
          </p>
        </div>
      )}

      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <span className="whatsapp-fab-pulse"></span>
        <svg
          viewBox="0 0 24 24"
          width="32"
          height="32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2zm.01 16.59c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.16 8.16 0 0 1-1.26-4.38c0-4.51 3.67-8.18 8.18-8.18 2.18 0 4.24.85 5.78 2.39a8.13 8.13 0 0 1 2.39 5.78c0 4.52-3.67 8.19-8.18 8.19zm4.49-6.13c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.66.81-.81.98-.15.17-.3.19-.55.07-.25-.12-1.05-.39-2.01-1.24-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.77 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.16 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.3z" />
        </svg>
      </a>
    </div>
  )
}
