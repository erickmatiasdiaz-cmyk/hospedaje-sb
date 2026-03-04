// ==========================================
// Botón flotante WhatsApp
// ==========================================

import { site } from "@/data/site";

export default function WhatsappFloat() {
  return (
    <a
      href={site.whatsappLink}
      className="fixed bottom-6 right-6 bg-green-500 text-white w-16 h-16 flex items-center justify-center rounded-full shadow-lg text-2xl hover:scale-110 transition"
    >
      💬
    </a>
  );
}