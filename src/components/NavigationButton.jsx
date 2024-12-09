import React from "react";
import "../components/Pagination/style.css";

const NavigationButton = ({
  currentIndex,
  totalIndex,
  setSelected,
  data,
  validateFields,
  selectedData,
  gridRef,
}) => {
  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelected(data[currentIndex - 1].name);
    }
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNext = () => {
    const currentSection = data[currentIndex]?.name;

    if (selectedData && currentIndex < totalIndex - 1) {
      setSelected(data[currentIndex + 1].name);
    }

    if (validateFields(currentSection) && currentIndex < totalIndex - 1) {
      setSelected(data[currentIndex + 1].name);
    }
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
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
  );
};

export default NavigationButton;
