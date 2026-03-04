"use client";

// ==========================================
// BENEFICIOS DEL HOSPEDAJE
// ==========================================

import { Wifi, Car, MapPin, Moon } from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    icon: Wifi,
    title: "WiFi rápido",
    description: "Internet disponible para todos los huéspedes.",
  },
  {
    icon: Car,
    title: "Estacionamiento",
    description: "Espacio seguro para vehículos.",
  },
  {
    icon: MapPin,
    title: "Buena ubicación",
    description: "Cerca del centro de Santa Bárbara.",
  },
  {
    icon: Moon,
    title: "Ambiente tranquilo",
    description: "Ideal para descansar después del trabajo o viaje.",
  },
];

export default function Services() {
  return (
    <section className="bg-gray-50 py-24">

      <div className="mx-auto max-w-6xl px-6">

        <h2 className="text-center text-3xl font-bold mb-16">
          ¿Por qué hospedarte con nosotros?
        </h2>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={index}>

                <div className="flex flex-col items-center text-center gap-4">

                  <Icon
                    size={36}
                    className="text-[var(--color-primary)]"
                  />

                  <h3 className="font-semibold">
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-600">
                    {service.description}
                  </p>

                </div>

              </Reveal>
            );
          })}

        </div>

      </div>

    </section>
  );
}