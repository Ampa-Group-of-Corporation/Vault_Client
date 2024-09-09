import React, { useState } from 'react';
import './style.css'; // Assuming you have your CSS in a separate file

const Pagination = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const pages = [1, 2, 3, 4, 5, 6];
  const totalPages = pages.length;

  const handleClick = (page) => {
    setCurrentPage(page);
  };

  const handlePrevClick = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="pagination">
      <ul>
        <li
          className={`prev ${currentPage === 1 ? 'disabled' : ''}`}
          onClick={handlePrevClick}
        >
          <a href="#">◄</a>
        </li>
        {pages.map((page) => (
          <li
            key={page}
            className={currentPage === page ? 'active' : ''}
            onClick={() => handleClick(page)}
          >
            <a href="#">{page}</a>
          </li>
        ))}
        <li
          className={`next ${currentPage === totalPages ? 'disabled' : ''}`}
          onClick={handleNextClick}
        >
          <a href="#">►</a>
        </li>
      </ul>
    </div>
  );
};

export default Pagination;
