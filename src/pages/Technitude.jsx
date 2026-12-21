
import React, { useState, useRef } from "react";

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
        size: "large",
        title: "The Highlights",
        image:
          "https://ik.imagekit.io/1d7r3royk/technitude/WhatsApp%20Video%202026-12-18%20at%2010.58.21%20PM.mp4?updatedAt=1797759142840",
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
          "https://ik.imagekit.io/pcx4ccivi/afd8866b-8a4b-4791-9ae5-5b8a9f7d7703.jpg",
      },
      {
        id: 5,
        size: "small",
        title: "The Experience",
        image:
          "https://ik.imagekit.io/igsnxowfs/Events%202026/Technitude%2026/f5ae5846-68a8-4414-a180-6e1a93ae099f%20(1).mp4",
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
      {
        id: 9,
        size: "small",
        title: "The Experience",
        image:
          "https://ik.imagekit.io/pcx4ccivi/b4e4c336-14ef-4c25-b27c-617611579fd5%20(1).mp4",
      },
      {
        id: 10,
        size: "small",
        title: "The Experience",
        image:
          "https://ik.imagekit.io/pcx4ccivi/IMG_2762.PNG",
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
     
    ],
  },
};

export default function Technitude({
  onBack,
  selectedYear: initialYear = "2026-27",
}) {
  const [selectedYear, setSelectedYear] = useState(initialYear);
  const [mutedVideos, setMutedVideos] = useState({});
  const videoRefs = useRef({});

const items = technitudeData.years[selectedYear] || [];
const yearImage = yearImages[selectedYear];

  // INDIVIDUAL VIDEO MUTE / UNMUTE
  const toggleVideoAudio = (id) => {
    const video = videoRefs.current[id];

    if (!video) return;

    const nextMuted = !(mutedVideos[id] ?? true);

    video.muted = nextMuted;

    setMutedVideos((prev) => ({
      ...prev,
      [id]: nextMuted,
    }));
  };

  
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
      {Object.keys(technitudeData.years).map((year) => (
        <button
          key={year}
          type="button"
          className={`year-btn ${
            selectedYear === year ? "active" : ""
          }`}
          onClick={() => {
            setSelectedYear(year);
            setMutedVideos({});
            videoRefs.current = {};
          }}
        >
          {year}
        </button>
      ))}
    </div>

    {/* BENTO GALLERY */}
    {items.length > 0 ? (
      <div className="bento-grid">
        {items.map((item) => {
          const isMuted = mutedVideos[item.id] ?? true;

          return (
           <article
  className={`bento-card bento-${item.size}`}
  key={`${selectedYear}-${item.id}`}
>
  {/\.(mp4|webm|ogg)(\?|$)/i.test(item.image) ? (
    <>
      <video
        ref={(el) => {
          videoRefs.current[item.id] = el;
        }}
        src={item.image}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
      />

      <button
        className="video-audio-btn"
        type="button"
        onClick={() => toggleVideoAudio(item.id)}
        aria-label={isMuted ? "Turn audio on" : "Turn audio off"}
      >
        {isMuted ? "🔇" : "🔊"}
      </button>
    </>
  ) : (
    <img
      src={item.image}
      alt={item.title}
      loading="lazy"
    />
  )}
</article>
          );
        })}
      </div>
    ) : (
      <div className="year-empty">
        <h2>{selectedYear}</h2>
        <p>Memories are being added soon.</p>
      </div>
    )}

  </section>
);
}