"use client";

// ==========================================
// NAVBAR PREMIUM DINÁMICO
// Cambia estilo al hacer scroll
// ==========================================

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300
      ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">

        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3">

          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-black/10 bg-white shadow-sm">

            <Image
              src="/logo.png"
              alt="Logo SB Hospedaje"
              fill
              className="object-cover object-center"
              priority
            />

          </div>

          <h1
            className={`font-bold tracking-tight transition ${
              scrolled ? "text-black" : "text-white"
            }`}
          >
            {site.name}
          </h1>

        </a>

        {/* Menu */}
        <nav
          className={`hidden items-center gap-8 text-sm font-semibold md:flex transition ${
            scrolled ? "text-gray-700" : "text-white"
          }`}
        >

          <a href="#servicios" className="hover:opacity-70">
            Servicios
          </a>

          <a href="#galeria" className="hover:opacity-70">
            Galeria
          </a>

          <a href="#ubicacion" className="hover:opacity-70">
            Ubicación
          </a>

        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`rounded-md p-2 transition md:hidden ${
            scrolled ? "text-black" : "text-white"
          }`}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Botón */}
        <a
          href={site.whatsappLink}
          className="hidden rounded-full bg-black px-5 py-2 text-sm font-semibold text-white transition hover:scale-105 md:inline-flex"
        >
          Reservar
        </a>

      </div>

      {mobileOpen && (
        <div className="border-t border-black/10 bg-white/95 px-6 py-4 shadow-md backdrop-blur md:hidden">
          <nav className="flex flex-col gap-4 text-sm font-semibold text-gray-800">
            <a href="#servicios" onClick={() => setMobileOpen(false)}>
              Servicios
            </a>
            <a href="#galeria" onClick={() => setMobileOpen(false)}>
              Galeria
            </a>
            <a href="#ubicacion" onClick={() => setMobileOpen(false)}>
              Ubicacion
            </a>
            <a
              href={site.whatsappLink}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full bg-black px-5 py-2 text-sm font-semibold text-white"
            >
              Reservar
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
