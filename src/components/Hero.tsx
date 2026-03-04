"use client";

// ==========================================
// HERO SLIDER + PARALLAX + SEO LOCAL
// Optimizado para búsquedas locales
// ==========================================

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/site";

export default function Hero() {

  // imágenes del slider
  const slides = [
    "/hero1.png",
    "/hero2.png",
    "/hero3.png",
  ];

  const [index, setIndex] = useState(0);

  // slider automático
  useEffect(() => {

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);

  }, []);

  // efecto parallax
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);

  return (
    <section
      id="inicio"
      className="relative flex h-screen w-full items-center justify-center pt-24 overflow-hidden"
    >

      {/* fondo slider */}
      <motion.div style={{ y }} className="absolute inset-0">

        <AnimatePresence>

          <motion.div
            key={slides[index]}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slides[index]})`,
              backgroundPosition: "center 35%",
            }}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          />

        </AnimatePresence>

      </motion.div>

      {/* overlay oscuro */}
      <div className="absolute inset-0 bg-black/60" />

      {/* gradiente */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

      {/* contenido */}
      <div className="relative z-10 max-w-3xl px-6 text-center text-white">

        {/* SEO TITLE */}
        <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">

          Hospedaje en Santa Bárbara

        </h1>

        {/* SEO DESCRIPTION */}
        <p className="mb-10 text-lg text-gray-200 md:text-xl">

          <strong>{site.name}</strong> ofrece arriendo de piezas y cabañas cómodas
          en <strong>{site.city}</strong>. Ideal para trabajadores y turistas que
          buscan un lugar tranquilo para hospedarse.

        </p>

        {/* BOTONES */}
        <div className="flex flex-col justify-center gap-4 md:flex-row">

          <a
            href={site.whatsappLink}
            className="rounded-full bg-[var(--color-primary)] px-8 py-4 text-lg font-semibold text-black transition hover:scale-105"
          >
            Reservar por WhatsApp
          </a>

          <a
            href="#galeria"
            className="rounded-full border border-white px-8 py-4 text-lg font-semibold transition hover:bg-white hover:text-black"
          >
            Ver habitaciones
          </a>

        </div>

      </div>

      {/* indicadores slider */}
      <div className="absolute bottom-8 flex gap-3">

        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-3 w-3 rounded-full transition ${
              index === i ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}

      </div>

    </section>
  );
}