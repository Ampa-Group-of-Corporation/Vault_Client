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
  
    if (selectedData && selectedData?.chit_id !== null) {
      setSelected(data[currentIndex + 1]?.name);
    } else if (validateFields(currentSection)) {
      setSelected(data[currentIndex + 1]?.name);
    } else {
      console.warn("Validation failed for the current section:", currentSection);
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
