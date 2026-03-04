"use client";

// ======================================
// CTA PREMIUM RESERVA
// ======================================

import { site } from "@/data/site";
import { Phone, MessageCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-32">

      {/* Fondo degradado */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black" />

      <div className="relative mx-auto max-w-5xl px-6 text-center text-white">

        {/* Título */}

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Reserva tu estadía hoy
        </h2>

        {/* Descripción */}

        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">
          Consulta disponibilidad en <strong>{site.name}</strong>.  
          Arriendo de piezas y cabañas cómodas en{" "}
          <strong>{site.city}</strong>.
        </p>

        {/* BOTONES */}

        <div className="flex flex-col md:flex-row justify-center gap-6">

          {/* WhatsApp */}

          <a
            href={site.whatsappLink}
            className="flex items-center justify-center gap-3 bg-[var(--color-primary)] text-black font-semibold px-8 py-4 rounded-xl hover:scale-105 transition"
          >
            <MessageCircle size={20} />
            Reservar por WhatsApp
          </a>

          {/* Llamar */}

          <a
            href={`tel:${site.phone}`}
            className="flex items-center justify-center gap-3 border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition"
          >
            <Phone size={20} />
            Llamar ahora
          </a>

        </div>

        {/* Beneficios */}

        <div className="flex flex-wrap justify-center gap-8 mt-12 text-sm text-gray-400">

          <span>✔ Respuesta rápida</span>
          <span>✔ Consulta disponibilidad</span>
          <span>✔ Atención directa</span>

        </div>

      </div>
    </section>
  );
}