import { MapPin, Navigation } from "lucide-react";
import { site } from "@/data/site";

const mapLink = site.mapsLink;
const mapEmbedLink = `https://www.google.com/maps?q=${site.coordinates.lat},${site.coordinates.lng}&z=17&output=embed`;

export default function Location() {
  return (
    <section id="ubicacion" className="bg-gray-50 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-16 text-center text-4xl font-bold">Donde Estamos</h2>

        <div className="grid gap-8 rounded-2xl border bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">
          <div className="flex flex-col justify-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
              Ubicacion
            </p>

            <h3 className="mb-4 text-2xl font-bold">{site.city}</h3>

            <p className="mb-8 flex items-start gap-2 text-gray-700">
              <MapPin className="mt-0.5 shrink-0 text-primary" size={18} />
              <span>{site.location}</span>
            </p>

            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              <Navigation size={16} />
              Ver en Google Maps
            </a>
          </div>

          <div className="min-h-72 overflow-hidden rounded-xl border">
            <iframe
              title="Mapa de ubicacion de SB Hospedaje"
              src={mapEmbedLink}
              className="h-full min-h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
