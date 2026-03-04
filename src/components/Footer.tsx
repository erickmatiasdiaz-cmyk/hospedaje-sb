"use client";

// ======================================
// FOOTER PREMIUM
// ======================================

import Image from "next/image";
import { site } from "@/data/site";
import { MapPin, Phone, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">

      <div className="mx-auto max-w-6xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-3">

          {/* MARCA */}

          <div>

            <div className="flex items-center gap-3 mb-4">

              <div className="bg-white p-2 rounded-full">
              <Image
              src="/logo.png"
              alt="SB Hospedaje"
              width={42}
              height={42}
              />
          </div>

              <h3 className="text-xl font-bold">
                {site.name}
              </h3>

            </div>

            <p className="text-gray-400 text-sm">
              Arriendo de piezas y cabañas cómodas en {site.city}.  
              Ideal para trabajadores y turistas.
            </p>

          </div>

          {/* NAVEGACION */}

          <div>

            <h4 className="font-semibold mb-4">
              Navegación
            </h4>

            <ul className="space-y-3 text-sm text-gray-400">

              <li>
                <a href="#inicio" className="hover:text-white transition">
                  Inicio
                </a>
              </li>

              <li>
                <a href="#servicios" className="hover:text-white transition">
                  Servicios
                </a>
              </li>

              <li>
                <a href="#galeria" className="hover:text-white transition">
                  Galería
                </a>
              </li>

              <li>
                <a href="#ubicacion" className="hover:text-white transition">
                  Ubicación
                </a>
              </li>

            </ul>

          </div>

          {/* CONTACTO */}

          <div>

            <h4 className="font-semibold mb-4">
              Contacto
            </h4>

            <div className="space-y-4 text-sm text-gray-400">

              <div className="flex items-center gap-3">

                <MapPin size={18} />

                <span>
                  {site.location}
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Phone size={18} />

                <a
                  href={`tel:${site.phone}`}
                  className="hover:text-white transition"
                >
                  {site.phone}
                </a>

              </div>

              <div className="flex items-center gap-3">

                <MessageCircle size={18} />

                <a
                  href={site.whatsappLink}
                  className="hover:text-white transition"
                >
                  WhatsApp
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* DIVIDER */}

        <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-gray-500">

          © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.

        </div>

      </div>

    </footer>
  );
}