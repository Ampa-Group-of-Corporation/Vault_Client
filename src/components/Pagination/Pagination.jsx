import React from "react";
import './style.css';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handleClick = (page) => {
    onPageChange(page);
  };

  const handlePrevClick = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="pagination">
      <ul>
        <li className={`prev ${currentPage === 1 ? "disabled" : ""}`} onClick={handlePrevClick}>
          <a href="#">◄</a>
        </li>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <li key={page} className={currentPage === page ? "active" : ""} onClick={() => handleClick(page)}>
            <a href="#">{page}</a>
          </li>
        ))}
        <li className={`next ${currentPage === totalPages ? "disabled" : ""}`} onClick={handleNextClick}>
          <a href="#">►</a>
        </li>
      </ul>
    </div>
  );
};

export default Pagination;
