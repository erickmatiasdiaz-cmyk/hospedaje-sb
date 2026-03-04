"use client";

// ==========================================
// TIPOS DE ALOJAMIENTO (PRODUCTO)
// ==========================================

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { site } from "@/data/site";

export default function Rooms() {
  return (
    <section id="servicios" className="bg-white py-28">

      <div className="mx-auto max-w-6xl px-6">

        <h2 className="text-center text-4xl font-bold mb-6">
          Tipos de alojamiento
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Ofrecemos distintas opciones de hospedaje en Santa Bárbara
          para trabajadores y turistas que buscan comodidad y tranquilidad.
        </p>

        <div className="grid gap-12 md:grid-cols-2">

          {/* PIEZA */}

          <Reveal>
            <motion.div
              whileHover={{ y: -5 }}
              className="overflow-hidden rounded-2xl border shadow-sm hover:shadow-xl transition"
            >

              <Image
                src="/room1.jpg"
                alt="Pieza en Santa Bárbara"
                width={600}
                height={400}
                className="h-64 w-full object-cover"
              />

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-4">
                  Pieza
                </h3>

                <p className="text-gray-600 mb-6">
                  Habitaciones cómodas ideales para trabajadores
                  o estadías cortas en Santa Bárbara.
                </p>

                <ul className="space-y-2 text-sm text-gray-600 mb-6">
                  <li>✔ Cama cómoda</li>
                  <li>✔ WiFi disponible</li>
                  <li>✔ Baño compartido o privado</li>
                  <li>✔ Ambiente tranquilo</li>
                </ul>

                <a
                  href={site.whatsappLink}
                  className="inline-block bg-[var(--color-primary)] text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
                >
                  Consultar disponibilidad
                </a>

              </div>

            </motion.div>
          </Reveal>

          {/* CABAÑA */}

          <Reveal>
            <motion.div
              whileHover={{ y: -5 }}
              className="overflow-hidden rounded-2xl border shadow-sm hover:shadow-xl transition"
            >

              <Image
                src="/room2.jpg"
                alt="Cabaña en Santa Bárbara"
                width={600}
                height={400}
                className="h-64 w-full object-cover"
              />

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-4">
                  Cabaña
                </h3>

                <p className="text-gray-600 mb-6">
                  Espacio independiente con mayor comodidad
                  para estadías largas o grupos pequeños.
                </p>

                <ul className="space-y-2 text-sm text-gray-600 mb-6">
                  <li>✔ Espacio privado</li>
                  <li>✔ Cocina equipada</li>
                  <li>✔ WiFi</li>
                  <li>✔ Estacionamiento</li>
                </ul>

                <a
                  href={site.whatsappLink}
                  className="inline-block bg-[var(--color-primary)] text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
                >
                  Consultar disponibilidad
                </a>

              </div>

            </motion.div>
          </Reveal>

        </div>

      </div>

    </section>
  );
}