
import React, {
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./EventsCategories.css";

gsap.registerPlugin(ScrollTrigger);

// CATEGORY DATA
// Add your actual ImageKit URLs for both years.

const categories = [
  {
    id: "technitude",
    number: "01",
    title: "TECHNITUDE",
    description: "Technology. Development. Innovation.",

    yearImages: {
      "2026-27": [
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Technitude%2026/Screenshot%202026-12-18%20235749.png?updatedAt=1797618491172",
        
      ],

      "2025-26": [
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-19%20000632.png?updatedAt=1797619017254",
        
      ],
    },
  },

  {
    id: "milestone",
    number: "02",
    title: "MILESTONE",
    description: "Celebrating our journey and achievements.",

    yearImages: {
      "2026-27": [
       "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3213.JPG?updatedAt=1797777382204",
      ],

      "2025-26": [
        "https://ik.imagekit.io/1d7r3royk/MILESTONE%202025%2026/_10A3770.JPG?updatedAt=1797834162248",
      ],
    },
  },

  {
    id: "workshops",
    number: "03",
    title: "WORKSHOPS",
    description: "Learn. Experiment. Grow.",

    yearImages: {
      "2026-27": [
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Cloud_AWS%2026/GMC30092026_111938%20(3).jpg?updatedAt=1797272550464",
      ],

      "2025-26": [
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-20%20020321.png?updatedAt=1797712512082",
      ],
    },
  },

  {
    id: "beyond-bytes",
    number: "04",
    title: "BEYOND BYTES",
    description: "Ideas beyond boundaries.",

    yearImages: {
      "2026-27": [
        "https://ik.imagekit.io/igsnxowfs/Events%202026/Beyond_Bytes%2026/IMG_1492.HEIC?updatedAt=1797617604215",
      ],

      "2025-26": [
        "https://ik.imagekit.io/igsnxowfs/events/2025-26/Screenshot%202026-12-19%20233223.png",
      ],
    },
  },

  {
    id: "hackive",
    number: "05",
    title: "HACKIVE",
    description: "Create. Collaborate. Innovate.",

    yearImages: {
      "2026-27": [
        "https://ik.imagekit.io/1d7r3royk/HackHive%202026/image_12009e5f.jpg",
      ],

      "2025-26": [
        "https://ik.imagekit.io/pcx4ccivi/20260202_140426%20(1).jpg?updatedAt=1797949570499",
      ],
    },
  },
];

const years = ["2026-27", "2025-26"];

// CURVED CAROUSEL POSITIONS

const getCurvedSlots = (isTablet, isMobile) => {
  if (isMobile) {
    return [
      { x: -320, z: 0, rotateY: 0, scale: 0.9, opacity: 0, zIndex: 1 },
      { x: -240, z: 0, rotateY: 0, scale: 0.92, opacity: 0.4, zIndex: 2 },
      { x: 0, z: 0, rotateY: 0, scale: 1, opacity: 1, zIndex: 3 },
      { x: 240, z: 0, rotateY: 0, scale: 0.92, opacity: 0.4, zIndex: 2 },
      { x: 320, z: 0, rotateY: 0, scale: 0.9, opacity: 0, zIndex: 1 },
    ];
  }

  const stepX = isTablet ? 290 : 340;

  return [
    { x: -stepX * 1.9, z: 95, rotateY: 36, scale: 1, opacity: 0.85, zIndex: 1 },
    { x: -stepX, z: -30, rotateY: 18, scale: 1, opacity: 0.95, zIndex: 2 },
    { x: 0, z: -80, rotateY: 0, scale: 1, opacity: 1, zIndex: 3 },
    { x: stepX, z: -30, rotateY: -18, scale: 1, opacity: 0.95, zIndex: 2 },
    { x: stepX * 1.9, z: 95, rotateY: -36, scale: 1, opacity: 0.85, zIndex: 1 },
  ];
};

export default function EventsCategories({
  onSelectCategory,
  selectedYear,
  setSelectedYear,
}) {
  const sectionRef = useRef(null);
  const galleryRef = useRef(null);
  const stRef = useRef(null);

  const activeIndexRef = useRef(0);
  const prevIndexRef = useRef(0);

  const dragStartXRef = useRef(0);
  const didDragRef = useRef(false);
  const suppressClickRef = useRef(false);
  const clickResetRef = useRef(null);

 const [activeIndex, setActiveIndex] = useState(0);
const activeYear = selectedYear;

  useEffect(() => {
    return () => {
      window.clearTimeout(clickResetRef.current);
    };
  }, []);

  // ANIMATE CAROUSEL — linear order, no circular wrapping
 
const animateToIndex = useCallback((targetIndex, instant = false) => {
  const gallery = galleryRef.current;
  if (!gallery) return;

  const cards = gsap.utils.toArray(
    gallery.querySelectorAll(".event-row")
  );

  if (!cards.length) return;

  const width = window.innerWidth;
  const isMobile = width <= 700;
  const isTablet = width <= 1000 && width > 700;

  const slots = getCurvedSlots(isTablet, isMobile);

  cards.forEach((card, index) => {
    let offset = index - targetIndex;

    // Circular positioning on desktop and tablet only
    if (!isMobile) {
      const total = cards.length;

      if (offset > total / 2) {
        offset -= total;
      }

      if (offset < -total / 2) {
        offset += total;
      }
    }

    const slot = slots[offset + 2];
    const visible = Boolean(slot);

    const safeSlot = slot || {
      x: offset < 0
        ? -Math.max(width, 900)
        : Math.max(width, 900),
      z: 0,
      rotateY: 0,
      scale: 0.82,
      opacity: 0,
      zIndex: 0,
    };

    const position = {
      xPercent: -50,
      yPercent: -50,
      x: safeSlot.x,
      y: 0,
      z: safeSlot.z,
      rotateY: safeSlot.rotateY,
      scale: safeSlot.scale,
      opacity: visible ? safeSlot.opacity : 0,
      zIndex: safeSlot.zIndex,
      pointerEvents: visible ? "auto" : "none",
    };

    gsap.killTweensOf(card);

    if (instant) {
      gsap.set(card, position);
    } else {
      gsap.to(card, {
        ...position,
        duration: 0.5,
        ease: "power3.out",
        overwrite: true,
      });
    }
  });

  prevIndexRef.current = targetIndex;
  activeIndexRef.current = targetIndex;

  setActiveIndex((current) =>
    current === targetIndex ? current : targetIndex
  );
}, []);

  // NAVIGATION — buttons and side-card clicks share this path
  const goToIndex = useCallback((index) => {
    const clampedIndex = Math.max(0, Math.min(categories.length - 1, index));
    const st = stRef.current;

    if (st && window.innerWidth > 700) {
      const progress = clampedIndex / (categories.length - 1);
      const targetScroll = st.start + progress * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    } else {
      animateToIndex(clampedIndex);
    }
  }, [animateToIndex]);

  const handleStep = useCallback((direction) => {
    goToIndex(activeIndexRef.current + direction);
  }, [goToIndex]);

  // SCROLL-DRIVEN CAROUSEL
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const gallery = galleryRef.current;
    if (!section || !gallery) return;

    const mm = gsap.matchMedia();

   
mm.add("(min-width: 701px)", () => {
  const total = categories.length;
  const transitions = total - 1;

  // Scroll distance for all 4 card transitions
  const carouselScroll = transitions * 500;

  // Extra scroll distance to hold the final card and show footer
  const finalHold = 500;

  animateToIndex(activeIndexRef.current, true);

  const st = ScrollTrigger.create({
    trigger: section,
  start: "top top+=85",
    end: () => `+=${carouselScroll + finalHold}`,

    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,

    onUpdate: (self) => {
      const carouselProgress = Math.min(
        1,
        (self.progress * (carouselScroll + finalHold)) /
          carouselScroll
      );

      const index = Math.max(
        0,
        Math.min(
          total - 1,
          Math.round(carouselProgress * transitions)
        )
      );

      if (index !== activeIndexRef.current) {
        animateToIndex(index);
      }
    },
  });

  stRef.current = st;

  const refreshId = requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });

  return () => {
    cancelAnimationFrame(refreshId);
    st.kill();
    stRef.current = null;
  };
});

   
mm.add("(max-width: 700px)", () => {
  const total = categories.length;
  const transitions = total - 1;
  const carouselScroll = transitions * 400;
  const finalHold = 350;

  animateToIndex(activeIndexRef.current, true);

  const st = ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: () => `+=${carouselScroll + finalHold}`,
    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,

    onUpdate: (self) => {
      const progress = Math.min(
        1,
        (self.progress * (carouselScroll + finalHold)) /
          carouselScroll
      );

      const index = Math.max(
        0,
        Math.min(
          total - 1,
          Math.round(progress * transitions)
        )
      );

      if (index !== activeIndexRef.current) {
        animateToIndex(index);
      }
    },
  });

  stRef.current = st;

  return () => {
    st.kill();
    stRef.current = null;
  };
});


    return () => {
      mm.revert();
      stRef.current = null;
    };
  }, [animateToIndex]);

  // RESET CAROUSEL WHEN YEAR CHANGES

const handleYearChange = (year) => {
  setSelectedYear(year);

  activeIndexRef.current = 0;
  prevIndexRef.current = 0;

  const st = stRef.current;

  if (st) {
    window.scrollTo({
      top: st.start,
      behavior: "auto",
    });
  }

  animateToIndex(0, true);
};

  // DRAG HANDLERS

  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    dragStartXRef.current = e.clientX;
    didDragRef.current = false;
  };

  const handlePointerMove = (e) => {
    const deltaX = e.clientX - dragStartXRef.current;

    if (Math.abs(deltaX) > 10) {
      didDragRef.current = true;
    }
  };

  const handlePointerUp = (e) => {
    const deltaX = e.clientX - dragStartXRef.current;
    const dragged = didDragRef.current;

    didDragRef.current = false;

    if (Math.abs(deltaX) > 40) {
      suppressClickRef.current = true;

      handleStep(deltaX < 0 ? 1 : -1);

      window.clearTimeout(clickResetRef.current);

      clickResetRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 350);
    } else if (dragged) {
      suppressClickRef.current = true;

      window.clearTimeout(clickResetRef.current);

      clickResetRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 250);
    }
  };

  const handlePointerCancel = () => {
    didDragRef.current = false;
  };

  // CATEGORY CLICK

  const handleCardClick = (category, index) => {
    if (suppressClickRef.current || didDragRef.current) return;

    if (index !== activeIndexRef.current) {
      goToIndex(index);
      return;
    }

    onSelectCategory?.(category.id, activeYear);
  };

  // RENDER

  return (
    <section className="events-categories" ref={sectionRef}>

      {/* HEADING */}

      <div className="events-heading">
        <span className="events-label">THE PULSE OF SHAIDS</span>
        <h1>
          SHAIDS <span>EVENTS</span>
        </h1>
      </div>

      {/* GLASS SHOWCASE */}

      <div className="events-showcase">

        {/* YEAR TOGGLE */}

        <div
          className="events-year-toggle"
          aria-label="Select event year"
        >
          {years.map((year) => (
            <button
              key={year}
              type="button"
              className={`year-option ${
                activeYear === year ? "active" : ""
              }`}
              onClick={() => handleYearChange(year)}
              aria-pressed={activeYear === year}
            >
              {year}
            </button>
          ))}
        </div>

        {/* CATEGORY CARDS */}

        <div
          className="events-list"
          ref={galleryRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          {categories.map((category, index) => {
            const isCenter = index === activeIndex;

            const yearMedia = category.yearImages?.[activeYear];

            const cardImage = Array.isArray(yearMedia)
              ? yearMedia[0]
              : yearMedia;

            return (
              <button
                key={category.id}
                type="button"
                className={`event-row ${isCenter ? "is-center" : ""}`}
                data-card-index={index}
                onClick={() => handleCardClick(category, index)}
                aria-current={isCenter ? "true" : undefined}
                aria-label={isCenter ? `Open ${category.title}` : `Move to ${category.title}`}
              >
                <div className="event-image">

                  {cardImage && (
                    <img
                      key={`${category.id}-${activeYear}`}
                      src={cardImage}
                      alt={category.title}
                      draggable={false}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}

                  <div className="image-shade" />
                </div>

                <div className="event-details">
  <span className="event-number">
    {category.number} / {activeYear}
  </span>

  <h2 className="event-image-title">
    {category.title}
  </h2>

  <p>{category.description}</p>

  <span className="event-arrow">↗</span>
</div>
              </button>
            );
          })}
        </div>

        {/* GLASS SIDE OVERLAYS */}

        <div className="showcase-glass showcase-glass-left" />
        <div className="showcase-glass showcase-glass-right" />

      </div>

      {/* NAVIGATION */}

      <div className="slider-controls">
        <button
          type="button"
          className="slider-btn"
          onClick={() => handleStep(-1)}
          disabled={activeIndex === 0}
        >
          ← PREV
        </button>

        <span className="slider-counter">
          0{activeIndex + 1} / 0{categories.length}
        </span>

        <button
          type="button"
          className="slider-btn"
          onClick={() => handleStep(1)}
          disabled={activeIndex === categories.length - 1}
        >
          NEXT →
        </button>
      </div>

      {/* FOOTER */}
<div
  className={`events-footer ${
    activeIndex === categories.length - 1 ? "is-visible" : ""
  }`}
>
  <span>SCROLL OR CLICK TO EXPLORE</span>
  <span>SHAIDS • AI & DS DEPARTMENT</span>
</div>

    </section>
  );
}
