"use client";

// ==========================================
// GALERIA PREMIUM ESTILO AIRBNB
// ==========================================

import Image from "next/image";
import { useState } from "react";
import Reveal from "./Reveal";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Gallery() {

  const images = [
    "/room1.jpg",
    "/hero1.png",
    "/room1.jpg",
    "/hero1.png",
    "/room1.jpg",
  ];

  const [index, setIndex] = useState(-1);

  return (
    <section id="galeria" className="bg-gray-50 py-28">

      <div className="mx-auto max-w-6xl px-6">

        {/* TITULO */}

        <h2 className="mb-6 text-center text-4xl font-bold">
          Nuestro Hospedaje
        </h2>

        <p className="text-center text-gray-600 mb-16">
          Conoce nuestras instalaciones en Santa Bárbara.
        </p>

        {/* GRID */}

        <Reveal>
          <div className="grid gap-4 md:grid-cols-3">

            {/* IMAGEN GRANDE */}

            <div
              className="md:col-span-2 cursor-pointer overflow-hidden rounded-2xl"
              onClick={() => setIndex(0)}
            >

              <Image
                src={images[0]}
                alt="Hospedaje Santa Barbara"
                width={800}
                height={600}
                className="h-full w-full object-cover hover:scale-105 transition"
              />

            </div>

            {/* IMAGENES PEQUEÑAS */}

            <div className="grid gap-4">

              {images.slice(1).map((src, i) => (

                <div
                  key={i}
                  className="cursor-pointer overflow-hidden rounded-2xl"
                  onClick={() => setIndex(i + 1)}
                >

                  <Image
                    src={src}
                    alt="Habitaciones"
                    width={400}
                    height={300}
                    className="h-full w-full object-cover hover:scale-105 transition"
                  />

                </div>

              ))}

            </div>

          </div>
        </Reveal>

      </div>

      {/* LIGHTBOX */}

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        slides={images.map((src) => ({ src }))}
        index={index}
      />

    </section>
  );
}