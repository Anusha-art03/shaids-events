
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
  const [selectedYear, setSelectedYear] = useState("2026-27");

  const handleSelectCategory = (category, year) => {
    setSelectedCategory(category);
    setSelectedYear(year || "2026-27");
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
            onSelectCategory={handleSelectCategory}
          />
       ) : selectedCategory === "workshops" ? (
  <EventTimeline
  selectedYear={selectedYear}
  onBack={handleBackToCategories}
/>
        ) : selectedCategory === "technitude" ? (
          <Technitude
            selectedYear={selectedYear}
            onBack={handleBackToCategories}
          />
        ) : (
          <CategoryBento
            category={selectedCategory}
            selectedYear={selectedYear}
            onBack={handleBackToCategories}
          />
        )}
      </main>
    </>
  );
}
