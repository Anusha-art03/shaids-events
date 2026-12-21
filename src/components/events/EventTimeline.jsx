
import React, { useState } from "react";
import "./EventTimeline.css";

// ======================================
// WORKSHOPS DATA — YEAR-WISE IMAGEKIT CDN
// ======================================

const workshops = [
  {
    number: "01",
    folder: "DATA_ANALYTICS_SE",
    date: "09 JAN",
    year: "2026",

    title: {
      "2025-26": "EXPERT TALK ON AI HORIZONS",
      "2026-27": "DATA ANALYTICS SESSION FOR SE",
    },


    media: {
      "2025-26": [
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20020309.png",
        "https://ik.imagekit.io/pcx4ccivi/WORKSHOPS%202025%2026/Expert%20Talk%20on%20AI%20Horizons_%20Exploring%20the_Future%20of%20Artificial%20Intelligence.mp4",
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20020329.png",
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20020321.png",
      ],

      "2026-27": [
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Big%20data/20260109_102019.jpg",
        "https://ik.imagekit.io/1d7r3royk/WORKSHOPS%202026%2027/Hands%20on%20Workshop%20_%20Advanced%20Data_Analysis%20and%20Visualization%20using%20Python%20&_Power%20BI.mp4?updatedAt=1797760501579",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Big%20data/20260109_110230.jpg",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Big%20data/20260109_111116.jpg",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Big%20data/20260109_110457(0).jpg",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Big%20data/20260109_110115.jpg",
      ],
    },
  },

  {
    number: "02",
    folder: "ML_LECTURE_TE",
    date: "02 FEB",
    year: "2026",

    title: {
      "2025-26": "TokenTech: Blockchain and itS Applications",
      "2026-27": "ML LECTURE FOR TE",
    },


    media: {
      "2025-26": [
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20015921.png",
        "https://ik.imagekit.io/pcx4ccivi/WORKSHOPS%202025%2026/TokenTech%20_%20Blockchain%20and%20its_applications%20(1).mp4",
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20015843.png",
      ],

      "2026-27": [
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ML_Lecture%2026/GMC02022026_112814.jpg?updatedAt=1797272546071",
        "https://ik.imagekit.io/1d7r3royk/WORKSHOPS%202026%2027/Mathematical%20Foundations%20for%20Machine_Learning.mp4?updatedAt=1797760498852",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ML_Lecture%2026/GMC02022026_112627.jpg?updatedAt=1797272549058",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ML_Lecture%2026/20260202_112050AMByGPSMapCamera.jpg",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ML_Lecture%2026/20260202_113005AMByGPSMapCamera.jpg?updatedAt=1797272537652",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ML_Lecture%2026/20260202_112054AMByGPSMapCamera.jpg?updatedAt=1797272545134",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ML_Lecture%2026/GMC02022026_112602.jpg?updatedAt=1797272546114",
      ],
    },
  },

  {
    number: "03",
    folder: "AI_SPARK_2026",
    date: "02 APR",
    year: "2026",

    title: {
      "2025-26": "AI SPARK 2025",
      "2026-27": "AI SPARK 2026",
    },

    

    media: {
      "2025-26": [
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20013854.png",
        "https://ik.imagekit.io/pcx4ccivi/WORKSHOPS%202025%2026/AI%20spark.mp4",
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20013932.png",
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20013906.png",
      ],

      "2026-27": [
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Ai_Spark%2026/20260402_101947AMByGPSMapCamera.jpg?updatedAt=1797272504032",
        "https://ik.imagekit.io/1d7r3royk/WORKSHOPS%202026%2027/AI%20SPARK%202026.mp4?updatedAt=1797760501310",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Ai_Spark%2026/20260402_105745.jpg?updatedAt=1797272501906",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Ai_Spark%2026/20260402_110623.jpg?updatedAt=1797272492257",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Ai_Spark%2026/IMG-20260402-WA0029.jpg?updatedAt=1797272437518",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Ai_Spark%2026/20260402_151906.jpg?updatedAt=1797272487586",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Ai_Spark%2026/20260402_152501.jpg?updatedAt=1797272493753",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Ai_Spark%2026/20260402_153548.jpg?updatedAt=1797272491553",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Ai_Spark%2026/IMG20260402102047.jpg?updatedAt=1797272452972",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Ai_Spark%2026/20260402_110110.jpg?updatedAt=1797272493195",
      ],
    },
  },

  {
    number: "04",
    folder: "BIG_DATA_ANALYTICS",
    date: "02 SEP",
    year: "2026",

    title: {
      "2025-26": "PROMPT ENGINEERING",
      "2026-27": "BE BIG DATA ANALYTICS LECTURE 2026",
    },

  

    media: {
      "2025-26": [
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20015523.png",
        "https://ik.imagekit.io/pcx4ccivi/WORKSHOPS%202025%2026/prompt%20engineering.mp4",
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20015507.png",
      ],

      "2026-27": [
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ai%20spark/20260902_21614PMByGPSMapCamera.jpg?updatedAt=1797705976931",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ai%20spark/20260902_23344PMByGPSMapCamera.jpg?updatedAt=1797705976385",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ai%20spark/IMG20260902145203.jpg?updatedAt=1797705968271",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ai%20spark/20260902_21251PMByGPSMapCamera.jpg?updatedAt=1797705977167",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/ai%20spark/GMC02092026_141856%20(1).jpg?updatedAt=1797705977419",
      ],
    },
  },

  {
    number: "05",
    folder: "CLOUD_AWS_26",
    date: "30 SEP",
    year: "2026",

    title: {
      "2025-26": "GLOBAL EDGE : CRAFT YOUR FUTURE FROM CAMPUS TO CAREER",
      "2026-27": "CLOUD AWS 26",
    },


    media: {
      "2025-26": [
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20021014.png",
        "https://ik.imagekit.io/pcx4ccivi/WORKSHOPS%202025%2026/Global%20Edge%20_%20Craft%20your%20future%20from_campus%20to%20career.mp4",
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20020955.png",
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20021023.png",
      ],

      "2026-27": [
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Cloud_AWS%2026/20260930_112051AMByGPSMapCamera%20(3).jpg?updatedAt=1797272545590",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Cloud_AWS%2026/GMC30092026_111900%20(3).jpg?updatedAt=1797272549493",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Cloud_AWS%2026/20260930_112623AMByGPSMapCamera%20(3).jpg?updatedAt=1797272544691",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Cloud_AWS%2026/GMC30092026_111938%20(3).jpg?updatedAt=1797272550464",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Cloud_AWS%2026/IMG_4802%20(3).JPG?updatedAt=1797272525558",
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Cloud_AWS%2026/20260930_120825PMByGPSMapCamera%20(3).jpg?updatedAt=1797272548927",
      ],
    },
  },

  {
    number: "06",
    folder: "TE_ARCHIVE_2026",
    date: "03 SEP",
    year: "2026",

    title: {
      "2025-26": "TE ARCHIVE",
      "2026-27": "TE ARCHIVE",
    },


    media: {
      "2025-26": [],
      "2026-27": [
        "https://ik.imagekit.io/igsnxowfs/Events%202026/TE%20archive/GMC03092026_122145%20(2).jpg?updatedAt=1797706392304",
        "https://ik.imagekit.io/pcx4ccivi/WORKSHOPS%202025%2026/Aspire%20amd%20Achieve%20career%20guidance%20and%20consultancy%20__%20_explorepage%20_dmce%20_fyp%20_viral%20_trending%20(1).mp4",
       "https://ik.imagekit.io/igsnxowfs/Events%202026/TE%20archive/GMC03092026_131857%20(2).jpg?updatedAt=1797706394153",
       "https://ik.imagekit.io/igsnxowfs/Events%202026/TE%20archive/GMC03092026_132129%20(2).jpg?updatedAt=1797706394127",
       "https://ik.imagekit.io/igsnxowfs/Events%202026/TE%20archive/20260903_122142PMByGPSMapCamera%20(1).jpg?updatedAt=1797706393250",
       "https://ik.imagekit.io/igsnxowfs/Events%202026/TE%20archive/GMC03092026_131704%20(2).jpg?updatedAt=1797706393168",
 
 
      ],
    },
  },
];

// ======================================
// AUTOMATIC IMAGE / VIDEO DETECTION
// ======================================

const getWorkshopMedia = (event, academicYear) => {
  const mediaList = event.media[academicYear] || [];

  return mediaList.map((url, index) => {
    const cleanUrl = url.split("?")[0];
    const isVideo = /\.(mp4|webm|mov|m4v)$/i.test(cleanUrl);

    return {
      url,
      name: `${event.folder}-${index + 1}`,
      type: isVideo ? "video" : "image",
    };
  });
};

// ======================================
// WORKSHOPS TIMELINE
// ======================================

export default function EventTimeline({ selectedYear, onBack }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [mutedVideos, setMutedVideos] = useState({});

  // ======================================
  // EVENT DETAILS + MEDIA GALLERY
  // ======================================

  if (selectedEvent) {
    const galleryMedia = getWorkshopMedia(
      selectedEvent,
      selectedEvent.activeAcademicYear
    );

    return (
      <section className="workshop-detail-page">

        <button
          className="timeline-back-button"
          onClick={() => setSelectedEvent(null)}
        >
          ← RETURN TO TIMELINE
        </button>

        <div className="workshop-detail-content">

          <span className="detail-label">
            SHAIDS / WORKSHOPS
          </span>

          <h1>
            {selectedEvent.title[selectedEvent.activeAcademicYear]}
          </h1>

          <h3 className="workshop-year">
            {selectedEvent.activeAcademicYear}
          </h3>

          <span className="detail-category">
            {selectedEvent.category}
          </span>

          <div className="detail-divider" />

          {/* MEDIA GALLERY */}

          <div className="workshop-gallery">

            {galleryMedia.length > 0 ? (

              galleryMedia.map((media, index) => (
                <div
                  className="workshop-gallery-item"
                  key={`${media.url}-${index}`}
                >

                  {media.type === "video" ? (
                    <div
                      className="workshop-video-wrapper"
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        minHeight: "280px",
                        overflow: "hidden",
                      }}
                    >
                      <video
                        src={media.url}
                        autoPlay
                        muted={mutedVideos[media.url] !== false}
                        loop
                        playsInline
                        preload="metadata"
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                          minHeight: "280px",
                          objectFit: "cover",
                        }}
                      />

                      <button
                        type="button"
                        className="workshop-sound-toggle"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();

                          setMutedVideos((prev) => ({
                            ...prev,
                            [media.url]: prev[media.url] === false,
                          }));
                        }}
                      >
                        <span className="sound-icon">
                          {mutedVideos[media.url] === false ? "♫" : "♪"}
                        </span>

                        <span>
                          {mutedVideos[media.url] === false ? "" : ""}
                        </span>
                      </button>
                    </div>
                  ) : (
                    <img
                      src={media.url}
                      alt={`${selectedEvent.title[selectedEvent.activeAcademicYear]} ${index + 1}`}
                      loading="lazy"
                    />
                  )}

                </div>
              ))

            ) : (

              <div className="workshop-gallery-empty">
                <span>✦</span>
                <h2>MEMORIES COMING SOON</h2>
                <p>No photos or videos added yet.</p>
              </div>

            )}

          </div>

        </div>
      </section>
    );
  }

  // ======================================
  // ORIGINAL WORKSHOPS TIMELINE
  // ======================================

  return (
    <section className="workshops-timeline">

      <button
        className="technitude-back-button"
        onClick={onBack}
      >
        <span>←</span> EXPLORE EVENTS
      </button>

      <div className="timeline-heading">
        <h1>WORKSHOPS</h1>
      </div>

      <div className="timeline-frame">

        <div className="timeline-corner top-left" />
        <div className="timeline-corner top-right" />
        <div className="timeline-corner bottom-left" />
        <div className="timeline-corner bottom-right" />

        <div
          className="timeline-wrapper"
          onWheel={(e) => {
            e.preventDefault();

            const amount =
              Math.abs(e.deltaY) > Math.abs(e.deltaX)
                ? e.deltaY
                : e.deltaX;

            e.currentTarget.scrollLeft += amount;
          }}
        >

          <div className="timeline-track">

            {workshops
              .filter((event) =>
                selectedYear === "2025-26"
                  ? event.folder !== "TE_ARCHIVE_2026"
                  : true
              )
              .map((event, index) => (
                <article
                  className={`timeline-event ${
                    index % 2 === 0 ? "above" : "below"
                  }`}
                  key={event.folder}
                >

                  <button
                    type="button"
                    className="timeline-card"
                    onClick={() => {
                      setSelectedEvent({
                        ...event,
                        activeAcademicYear: selectedYear,
                      });
                    }}
                    aria-label={`View ${event.title[selectedYear]}`}
                  >

                    <span className="timeline-event-number">
                      EVENT / {event.number}
                    </span>

                    <h2>{event.title[selectedYear]}</h2>

                    <span className="timeline-card-line" />

                    <span className="timeline-view">
                      VIEW EVENT ↗
                    </span>

                  </button>

                  <span className="timeline-date">
                    {selectedYear === "2025-26" ? (
                      <small>2025</small>
                    ) : (
                      <>
                        {event.date}
                        <small>2026</small>
                      </>
                    )}
                  </span>

                  <div className="timeline-connector">
                    <span className="timeline-dot" />
                  </div>

                </article>
              ))}

          </div>
        </div>
      </div>
    </section>
  );
}
