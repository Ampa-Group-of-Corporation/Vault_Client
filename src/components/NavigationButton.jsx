import React from "react";
import "../components/Pagination/style.css";
const NavigationButton = (query) => {
  const { currentIndex, totalIndex, setSelected, data } = query;

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelected(data[currentIndex - 1].name);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalIndex) {
      setSelected(data[currentIndex + 1].name);
    }
  };

  return (
    <>
      <div className="pagination navigation">
        <ul>
          <li
            className={`prev ${currentIndex === 0 ? "disabled" : ""}`}
            onClick={handlePrev}
          >
            <a>◄</a>
          </li>
      
          <li
            className={`next ${
              currentIndex + 1 === totalIndex ? "disabled" : ""
            }`}
            onClick={handleNext}
          >
            <a>►</a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default NavigationButton;
