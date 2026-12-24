import React, { useState } from "react";

import Navbar from "../components/Navbar";
import EventsCategories from "../components/events/EventsCategories";
import EventTimeline from "../components/events/EventTimeline";
import CategoryBento from "../components/events/CategoryBento";

import "../components/events/EventsCategories.css";
import "../components/events/EventTimeline.css";
import "../components/events/CategoryBento.css";

import Technitude from "./Technitude";
import "./Technitude.css";

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Default academic year
  const [selectedYear, setSelectedYear] = useState("2025-26");

  const handleSelectCategory = (category, year) => {
    setSelectedCategory(category);

    // Agar category se year aaye tabhi update karo
    // Otherwise existing selected year retain karo
    if (year) {
      setSelectedYear(year);
    }
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
  };

  return (
    <>
      {selectedCategory !== "workshops" && <Navbar />}

      <main className="events-page">
        {!selectedCategory ? (
          <EventsCategories
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            onSelectCategory={handleSelectCategory}
          />
        ) : selectedCategory === "workshops" ? (
          <EventTimeline
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            onBack={handleBackToCategories}
          />
        ) : selectedCategory === "technitude" ? (
          <Technitude
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            onBack={handleBackToCategories}
          />
        ) : (
          <CategoryBento
            category={selectedCategory}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            onBack={handleBackToCategories}
          />
        )}
      </main>
    </>
  );
}