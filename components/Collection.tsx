"use client";

import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import type { Locale } from "@/lib/i18n";

const assets = [
  {
    image: "/images/properties/villa-01/cover.jpg",
    exteriors: [
      "/images/properties/villa-01/exterior.png",
      "/images/properties/villa-01/exterior2.png",
      "/images/properties/villa-01/exterior3.png",
    ],
  },
  {
    image: "/images/properties/villa-02/cover.jpg",
    exteriors: [
      "/images/properties/villa-02/exterior.png",
      "/images/properties/villa-02/exterior2.png",
      "/images/properties/villa-02/exterior3.png",
    ],
  },
  {
    image: "/images/properties/villa-03/cover.jpg",
    exteriors: [
      "/images/properties/villa-03/exterior.png",
      "/images/properties/villa-03/exterior2.png",
      "/images/properties/villa-03/exterior3.png",
    ],
  },
];

export function Collection({ locale, t }: { locale: Locale; t: any }) {
  return (
    <section id="collection" className="bg-[#151714] py-24 text-[#eee9df] lg:py-36">
      <div className="page-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="section-index section-index-dark">{t.index}</p>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-5" delay={100}>
            <h2 className="section-heading text-[#f0ece3]">{t.heading}</h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-3 lg:mt-24 lg:gap-5">
          {t.homes.map((home: any, index: number) => (
            <Reveal key={home.name} delay={index * 90}>
              <article className={`property-card ${index === 1 ? "md:mt-20" : ""}`}>
                <div className="property-image-wrap">
                  <img
                    src={assets[index].image}
                    alt={`${home.name}, ${home.place}`}
                    className="property-image property-image-primary"
                  />

                  {assets[index].exteriors.map((src, exteriorIndex) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      aria-hidden="true"
                      loading="eager"
                      decoding="async"
                      className={`property-image property-cinematic-layer property-cinematic-layer-${exteriorIndex + 1}`}
                    />
                  ))}

                  <div className="property-number">0{index + 1}</div>
                  <div className="property-arrow">
                    {locale === "ar" ? <ArrowUpLeft size={18} /> : <ArrowUpRight size={18} />}
                  </div>
                </div>

                <div className="property-meta">
                  <div>
                    <p className="property-name">{home.name}</p>
                    <p className="property-place">{home.place}</p>
                  </div>
                  <div className="property-details">
                    <p>{home.price}</p>
                    <p>{home.details}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 flex justify-center lg:mt-28">
          <a href="#interiors" className="outline-button">
            {t.enter}
            {locale === "ar" ? <ArrowUpLeft size={15} /> : <ArrowUpRight size={15} />}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
