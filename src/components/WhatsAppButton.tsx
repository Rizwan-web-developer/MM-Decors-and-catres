import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../lib/business.ts';

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.08c-.24.68-1.42 1.3-1.95 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4.01.57.02.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.51-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.47.13.65-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact MM Caterers & Decorators on WhatsApp"
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.18 }}
      className="fixed bottom-5 right-5 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center border border-white/25 hover:bg-[#1EB957] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#571D2B]"
      title="Chat with MM Caterers & Decorators on WhatsApp"
    >
      <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
    </motion.a>
  );
}

interface WhatsAppCtaProps {
  message?: string;
  label?: string;
  variant?: 'dark' | 'light' | 'outline';
  className?: string;
}

export function WhatsAppCta({
  message,
  label = 'Chat on WhatsApp',
  variant = 'outline',
  className = '',
}: WhatsAppCtaProps) {
  const styles =
    variant === 'dark'
      ? 'bg-[#252222] text-[#F7F1E8] hover:bg-[#571D2B] border border-[#252222]'
      : variant === 'light'
        ? 'bg-[#F7F1E8] text-[#252222] hover:bg-[#D5B88A] border border-[#F7F1E8]'
        : 'border border-[#571D2B]/40 text-[#571D2B] hover:bg-[#571D2B] hover:text-[#F7F1E8]';

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg text-[13px] font-medium tracking-wide whitespace-nowrap transition-colors duration-200 ${styles} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
