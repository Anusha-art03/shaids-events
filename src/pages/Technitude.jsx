import React, { useState } from "react";

import technitudeLogo from "../assets/events/TECHNITUDE/technitude-logo.png";
import technitude2025 from "../assets/events/TECHNITUDE/technitude-st.png";

const yearImages = {
  "2026-27": technitudeLogo,
  "2025-26": technitude2025,
};

const technitudeData = {
  title: "TECHNITUDE",
  subtitle: "Where innovation meets imagination.",

  years: {
    "2026-27": [
      {
        id: 1,
        size: "large",title: "The Highlights",image:"https://ik.imagekit.io/1d7r3royk/technitude/WhatsApp%20Video%202026-12-18%20at%2010.58.21%20PM.mp4?updatedAt=1797759142840",
      },
      {
        id: 2,
        size: "small",
        title: "Technitude Moments",
        image:
          "https://ik.imagekit.io/1d7r3royk/technitude/WhatsApp%20Video%202026-12-18%20at%2010.55.15%20PM.mp4?updatedAt=1797759138316",
      },
      {
        id: 3,
        size: "small",
        title: "Event Highlights",
        image:
          "https://ik.imagekit.io/pcx4ccivi/IMG_2748.PNG",
      },
      {
        id: 4,
        size: "wide",
        title: "Beyond Technology",
        image:
          "https://ik.imagekit.io/igsnxowfs/Events%202026/Technitude%2026/afd8866b-8a4b-4791-9ae5-5b8a9f7d7703.webp",
      },
      {
        id: 5,
        size: "small",
        title: "The Experience",
        image:
          "https://ik.imagekit.io/igsnxowfs/Events%202026/Technitude%2026/IMG_2597%20(2).jpg?updatedAt=1797356004950",
      },
      {
        id: 6,
        size: "small",
        title: "Memories",
        image:
          "https://ik.imagekit.io/pcx4ccivi/3a236f27-9d62-4919-8de8-bea189ca00a0.jpg",
      },
      {
        id: 7,
        size: "wide",
        title: "Technitude 2026",
        image:
          "https://ik.imagekit.io/igsnxowfs/Events%202026/Technitude%2026/VID-20261007-WA0022%20(1).mp4?updatedAt=1797272514748",
      },
      {
        id: 8,
        size: "large",
        title: "Technitude 2026",
        image:
          "https://ik.imagekit.io/1d7r3royk/technitude/WhatsApp%20Video%202026-12-18%20at%2010.49.41%20PM.mp4?updatedAt=1797759133245",
      },
      {id:9, size:"small", image:"https://ik.imagekit.io/igsnxowfs/Events%202026/Technitude%2026/e5a40ed9-6d4a-4b3c-9729-00bd3d040197%20(1).mp4?updatedAt=1797355992314"},
      {id:10, size:"small", image: "https://ik.imagekit.io/igsnxowfs/Events%202026/Technitude%2026/Screenshot%202026-12-18%20235749.png?updatedAt=1797618491172"},
      {
        id: 11,
        size: "wide",
        title: "Technitude 2026",
        image:
          "https://ik.imagekit.io/igsnxowfs/Events%202026/Technitude%2026/IMG_2589%20(2).jpg?updatedAt=1797356006143",
      },
    ],

    "2025-26": [
      {
        id: 1,
        size: "large",
        title: "Technitude Highlights",
        image:
          "https://ik.imagekit.io/pcx4ccivi/Technitude.mp4",
      },
      {id:2, size:"small", image:"https://ik.imagekit.io/igsnxowfs/events/2025-26/technitude%202025%2026/WhatsApp%20Image%202026-12-28%20at%2011.22.01%20PM.jpeg"},
      {id:3, size:"small", image:"https://ik.imagekit.io/igsnxowfs/events/2025-26/image_90330406.jpg"},
      {id:4, size:"wide", image:"https://ik.imagekit.io/igsnxowfs/events/2025-26/Neon%20SHAiDS%20Display%20with%20Red%20Flower.png"},
      {id:5, size:"small", image:"https://ik.imagekit.io/igsnxowfs/events/2025-26/image.jpg"},
      {id:6, size:"small", image:"https://ik.imagekit.io/igsnxowfs/events/2025-26/image_c5bce6f0.jpg"},
      {id:7, size:"small", image:"https://ik.imagekit.io/igsnxowfs/events/2025-26/technitude%202025%2026/WhatsApp%20Image%202026-12-28%20at%2011.23.44%20PM.jpeg"},
      {id:8, size:"small", image:"https://ik.imagekit.io/igsnxowfs/events/2025-26/WhatsApp%20Image%202026-12-28%20at%2011.21.35%20PM.jpeg"},
    ],
  },
};

const isVideo = (url) =>
  /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);

export default function Technitude({
  onBack,
  selectedYear: initialYear = "2026-27",
}) {
  const [selectedYear, setSelectedYear] =
    useState(initialYear);

  const items =
    technitudeData.years[selectedYear] || [];

  const yearImage = yearImages[selectedYear];

  return (
    <section className="bento-page">

      {/* TOP HEADER */}
      <header className="technitude-topbar">

        <button
          className="bento-back"
          type="button"
          onClick={onBack}
        >
          ← BACK TO CATEGORIES
        </button>

        <img
          src={yearImage}
          alt={`Technitude ${selectedYear}`}
          className="technitude-heading-image"
        />

      </header>

      {/* TAGLINE */}
      <p className="technitude-subtitle">
        {technitudeData.subtitle}
      </p>

      {/* YEAR SELECTOR */}
      <div className="year-selector">

        {Object.keys(technitudeData.years).map(
          (year) => (
            <button
              key={year}
              type="button"
              className={`year-btn ${
                selectedYear === year
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setSelectedYear(year)
              }
            >
              {year}
            </button>
          )
        )}

      </div>

      {/* BENTO GALLERY */}
      {items.length > 0 ? (

        <div className="bento-grid">

          {items.map((item) => (

            <article
              className={`bento-card bento-${item.size}`}
              key={`${selectedYear}-${item.id}`}
            >

              {isVideo(item.image) ? (

                <video
                  src={item.image}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={item.title}
                />

              ) : (

            <img
  className={`technitude-image ${item.size}`}
  src={item.image}
  alt={item.title}
  loading="lazy"
/>
              )}

            </article>

          ))}

        </div>

      ) : (

        <div className="year-empty">
          <h2>{selectedYear}</h2>
          <p>
            Memories are being added soon.
          </p>
        </div>

      )}

    </section>
  );
}