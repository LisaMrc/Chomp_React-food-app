import { useState } from "react";
import newsData from "../data/newsData.js";
import "./NewsSlider.css";

export default function NewsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const selectPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };

  const selectNext = () => {
    if (currentIndex < newsData.length - 1) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }
  };

  return (
    <article className="news-slider">
      <h1>Latest news</h1>

      <div className="news-card" aria-live="polite">
        <h4>{newsData[currentIndex].title}</h4>
        <p>{newsData[currentIndex].content}</p>
      </div>

      <div className="news-controls">
        <button onClick={selectPrevious} disabled={currentIndex === 0}>
          <span className="bold">Previous</span>
        </button>
        <button
          onClick={selectNext}
          disabled={currentIndex === newsData.length - 1}
        >
          <span className="bold">Next</span>
        </button>
      </div>
    </article>
  );
}
