import React from "react";
import "../components/Pagination/style.css";
const NavigationButton = (query) => {
  const { currentIndex, totalIndex, setSelected, data, validateFields, selectedData } = query;


  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelected(data[currentIndex - 1].name);
    }
  };

  const handleNext = () => {
    const currentSection = data[currentIndex]?.name;
    if (selectedData) {
      if (currentIndex < totalIndex - 1) {
        setSelected(data[currentIndex + 1].name);
      } 
    }
    if (validateFields(currentSection)) {
      if (currentIndex < totalIndex - 1) {
        setSelected(data[currentIndex + 1].name);
      }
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
            className={`next ${currentIndex + 1 === totalIndex ? "disabled" : ""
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
