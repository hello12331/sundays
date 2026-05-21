import { useContentSettings } from "@/hooks/useBackend";
import { useState } from "react";

const FALLBACK_MESSAGE =
  "Hello SUNDAYS 👋\n\nI need cookies like the ones shown on your website 🍪\n\nPlease share:\n\n* Menu & prices\n* Available flavors\n* Minimum order quantity\n\nThank you 🙂";

function WhatsAppIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 3C9.373 3 4 8.373 4 15c0 2.385.68 4.613 1.857 6.5L4 29l7.7-1.83A12.93 12.93 0 0016 28c6.627 0 12-5.373 12-12S22.627 3 16 3z"
        fill="white"
      />
      <path
        d="M21.6 19.2c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45s1.06 2.84 1.2 3.04c.15.2 2.07 3.17 5.03 4.44.7.3 1.25.49 1.67.62.7.22 1.34.19 1.84.12.56-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"
        fill="#25D366"
      />
    </svg>
  );
}

export function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  const { data: contentSettings } = useContentSettings();

  if (!contentSettings) return null;
  if (contentSettings.whatsappEnabled === false) return null;

  const waNumber = contentSettings?.whatsappNumber || "6304462787";
  const waMessage = encodeURIComponent(
    contentSettings?.whatsappDefaultMessage || FALLBACK_MESSAGE,
  );
  const waLink = `https://wa.me/91${waNumber}?text=${waMessage}`;

  return (
    <div className="whatsapp-wrapper">
      {/* Tooltip */}
      {hovered && <div className="whatsapp-tooltip">Order on WhatsApp</div>}

      {/* Button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="whatsapp.floating_button"
        className="whatsapp-btn"
        aria-label="Order on WhatsApp"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
