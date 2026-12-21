
import React, { useState, useRef } from "react";

const categoryData = {
  milestone: {
    title: "MILESTONE",
    subtitle: "Celebrating achievements and memories.",
    years: {
      "2026-27": [
         ],
      "2025-26": [
        { id: 1, size: "large", title: "The Highlights", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3218.JPG?updatedAt=1797777383799"},
        { id: 2, size: "small", title: "Moments", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3219.JPG?updatedAt=1797777385402"},
        { id: 3, size: "small", title: "Celebrations", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3216.JPG?updatedAt=1797777381214"},
        { id: 4, size: "wide", title: "Together We Achieve", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3213.JPG?updatedAt=1797777382204"},
        { id: 5, size: "large", title: "The Highlights", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/12%20(1).JPG"},
        { id: 6,  size: "small", title: "Moments", image:"https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/DSC_0082.JPG?updatedAt=1797834160478"},
        { id: 7, size: "small", title: "Momnts", image:"https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3670.JPG"},
        { id: 8,  size: "wide", title: "Together We Achieve", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/WhatsApp%20Image%202026-02-15%20at%2011.23.11%20AM.jpeg?updatedAt=1797833810158"},
        { id: 9, size: "large", title: "The Highlights", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3656.JPG?updatedAt=1797834163095"},
{ id: 10, size: "small", title: "Moments", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3948.JPG?updatedAt=1797834178924"},
{ id: 11, size: "small", title: "Celebration", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3847.JPG?updatedAt=1797834163151" },
{ id: 12, size: "wide", title: "We", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A4012.JPG?updatedAt=1797834175137" },
{ id: 13, size: "large", title: "I", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3770.JPG?updatedAt=1797834162248" },
{ id: 14, size: "small", title: "Moments", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A4282.JPG?updatedAt=1797834158756"},
{ id: 15, size: "small", title: "Celebration", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A4175.JPG?updatedAt=1797834179964"},
{ id: 16, size: "small", title: "Memories", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3905.JPG?updatedAt=1797834165039"},
{ id: 17, size: "small", title: "Together", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3907.JPG?updatedAt=1797833964662"},
{ id: 18, size: "small", title: "Highlights", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3876.JPG?updatedAt=1797834181502"},
{ id: 19, size: "small", title: "Celebrations", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A4081.JPG?updatedAt=1797834154657"},
{ id: 20, size:"large", title: "I", image: "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A4175.JPG?updatedAt=1797834179964"},


],  
},
  },

  "beyond-bytes": {
    title: "BEYOND BYTES",
    subtitle: "Where technology meets creativity.",
    years: {
      "2026-27": [
        { id: 1, size: "large", title: "Innovation", image: "https://ik.imagekit.io/pcx4ccivi/Beyond%20Bytes%204.0%20Beyond%20the%20classroom,%20beyond%20the%20basics._explorepage%20_fyp%20_live.mp4" },
        { id: 2, size: "small", title: "Technology", image: "https://ik.imagekit.io/igsnxowfs/Events%202026/Beyond_Bytes%2026/IMG_1355.HEIC" },
        { id: 3, size: "small", title: "Ideas", image: "https://ik.imagekit.io/igsnxowfs/Events%202026/Beyond_Bytes%2026/IMG_1385.HEIC" },
        { id: 4, size: "wide", title: "Beyond Limits", image: "https://ik.imagekit.io/igsnxowfs/Events%202026/Beyond_Bytes%2026/IMG20260904102537_01.jpg?updatedAt=1797272520226" },
        { id: 5, size: "small", title: "Technology", image: "https://ik.imagekit.io/pcx4ccivi/IMG20260904100014.jpg" },
        { id: 6, size: "small", title: "Ideas", image: "https://ik.imagekit.io/igsnxowfs/Events%202026/Beyond_Bytes%2026/IMG20260904103420.jpg?updatedAt=1797272510899" },
        { id: 7, size: "wide", title: "Beyond Limits", image: "https://ik.imagekit.io/igsnxowfs/Events%202026/Beyond_Bytes%2026/IMG_1463.HEIC" },
        { id: 8, size: "small", title: "Technology", image: "https://ik.imagekit.io/pcx4ccivi/IMG20260904100007.jpg" },
        { id: 9, size: "small", title: "Technology", image: "https://ik.imagekit.io/igsnxowfs/Events%202026/Beyond_Bytes%2026/IMG_1392.HEIC" },
        { id: 10, size: "large", title: "beyond" , image: ""},
      ],
      "2025-26": [
  {
    id: 1,
    size: "large",
    title: "Beyond Bytes Highlights",
    image: "https://ik.imagekit.io/pcx4ccivi/beyond%20bytes.mp4",
  },
  {
    id: 2,
    size: "small",
    title: "Event Moments",
    image: "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20022443.png",
  },
{
   id: 3,
    size: "small",
    title: "Event Moments",
    image: "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20022548.png",
},
 {
    id: 4,
    size: "wide",
    title: "Beyond Bytes Highlights",
    image: "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20022607.png",
  },
],
    },
  },

  hackive: {
    title: "HACKIVE",
    subtitle: "Think. Build. Innovate.",
    years: {
      "2026-27": [
          ],
      "2025-26": [
        { id: 1, size: "large", title: "Hackathons", image: "https://ik.imagekit.io/1d7r3royk/HackHive%202025/20250327_174310.jpg?updatedAt=1769518313817" },
        { id: 2, size: "small", title: "Teamwork", image: "https://ik.imagekit.io/1d7r3royk/HackHive%202025/20250327_103733amByGPSMapCamera.jpg?updatedAt=1769518333780" },
        { id: 3, size: "small", title: "Problem Solving", image: "https://ik.imagekit.io/1d7r3royk/HackHive%202025/IMG_4172.JPG?updatedAt=1769518317317" },
        { id: 4, size: "wide", title: "Build Something Great", image: "https://ik.imagekit.io/1d7r3royk/HackHive%202025/hackhive%202.0.mp4" },
        { id: 5, size: "large", title: "Hackathons", image: "https://ik.imagekit.io/1d7r3royk/HackHive%202025/IMG_4219.JPG?updatedAt=1769518294815" },
        { id: 6, size: "small", title: "Teamwork", image: "https://ik.imagekit.io/1d7r3royk/HackHive%202025/IMG_4158.jpg?updatedAt=1769518201686" },
        { id: 7, size: "small", title: "Problem Solving", image: "https://ik.imagekit.io/1d7r3royk/HackHive%202025/20250327_153705.jpg?updatedAt=1769518306822" },
        { id: 8, size: "wide", title: "Build Something Great", image: "https://ik.imagekit.io/1d7r3royk/HackHive%202025/6282904157929194837.jpg?updatedAt=1769518037283" },
      ],
    },
  },
};

export default function CategoryBento({
  category,
  selectedYear = "2026-27",
  onBack,
}) {
  const data = categoryData[category];

  const [videoMuted, setVideoMuted] = useState(true);
  const videoRefs = useRef({});

  if (!data) {
    return (
      <section className="bento-page">
        <button
          className="bento-back"
          type="button"
          onClick={onBack}
        >
          ← BACK TO CATEGORIES
        </button>

        <h1>COMING SOON</h1>
      </section>
    );
  }

  const images = (data.years?.[selectedYear] || []).filter(
    (item) => item.image?.trim()
  );

  const toggleVideoAudio = () => {
    const nextMuted = !videoMuted;

    setVideoMuted(nextMuted);

    Object.values(videoRefs.current).forEach((video) => {
      if (video) {
        video.muted = nextMuted;
      }
    });
  };

  return (
    <section className="bento-page">

      <button
        className="bento-back"
        type="button"
        onClick={onBack}
      >
        ← BACK TO CATEGORIES
      </button>

      <header className="bento-header">
        <span className="bento-eyebrow">SHAIDS EVENTS</span>
        <h1>{data.title}</h1>
        <p>{data.subtitle}</p>
      </header>

      {images.length > 0 ? (
        <div className="bento-grid">
          {images.map((item) => {
            const isVideo = /\.(mp4|webm|mov)(?:$|[?#])/i.test(
              item.image
            );

            return (
              <article
                className={`bento-card bento-${item.size}`}
                key={`${selectedYear}-${item.id}`}
              >
                {isVideo ? (
                  <>
                 <div className="hackhive-video-frame">
  <video
    ref={(el) => {
      videoRefs.current[item.id] = el;
    }}
    className={
      selectedYear === "2025-26" && item.id === 4
        ? "hackhive-rotate"
        : ""
    }
    src={item.image}
    autoPlay
    muted={videoMuted}
    loop
    playsInline
    preload="metadata"
  />
</div>
                    <button
                      className="video-audio-btn"
                      type="button"
                      onClick={toggleVideoAudio}
                      aria-label={
                        videoMuted ? "Turn audio on" : "Turn audio off"
                      }
                      title={
                        videoMuted ? "Turn audio on" : "Turn audio off"
                      }
                    >
                      {videoMuted ? "🔇" : "🔊"}
                    </button>
                  </>
                ) : (
                  <img
                    src={item.image}
                    alt={item.title || ""}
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
