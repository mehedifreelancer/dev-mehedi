import { SiWhatsapp } from 'react-icons/si';
import { profile } from '../../data/profile';

export default function WhatsAppButton() {
  return (
    <a
      href={profile.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid h-13 w-13 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,.6)] transition-transform duration-300 hover:scale-110 sm:right-6 sm:bottom-6"
    >
      <SiWhatsapp size={26} />
    </a>
  );
}
