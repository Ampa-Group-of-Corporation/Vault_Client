import React from "react";
import "./style.css";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handleClick = (page) => {
    onPageChange(page);
  };

  const handlePrevClick = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  React.useEffect(() => {
    if (currentPage > totalPages) {
      onPageChange(totalPages || 1);
    }
  }, [totalPages, currentPage, onPageChange]);

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 6;
    const halfMaxPagesToShow = Math.floor(maxPagesToShow / 2);

    const createPageItem = (i) => (
      <li
        key={i}
        className={currentPage === i ? "active" : ""}
        onClick={() => handleClick(i)}
      >
        <a href="/#" onClick={(e) => e.preventDefault()}>
          {i}
        </a>
      </li>
    );

    const createEllipsis = (key) => (
      <li key={key} className="ellipsis">
        <FiberManualRecordIcon sx={{ fontSize: "0.35rem", color: "#e4bb6d" }} />
        <FiberManualRecordIcon sx={{ fontSize: "0.35rem", color: "#e4bb6d" }} />
        <FiberManualRecordIcon sx={{ fontSize: "0.35rem", color: "#e4bb6d" }} />
      </li>
    );

    if (totalPages <= maxPagesToShow) {
      // Show all pages — no ellipsis needed
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(createPageItem(i));
      }
    } else if (currentPage <= halfMaxPagesToShow) {
      // Near START → 1 2 3 4 ... 50
      for (let i = 1; i <= maxPagesToShow - 2; i++) {
        pageNumbers.push(createPageItem(i));
      }
      pageNumbers.push(createEllipsis("ellipsis-end"));
      pageNumbers.push(createPageItem(totalPages));
    } else if (currentPage >= totalPages - halfMaxPagesToShow) {
      // Near END → 1 ... 47 48 49 50
      pageNumbers.push(createPageItem(1));
      pageNumbers.push(createEllipsis("ellipsis-start"));
      for (let i = totalPages - (maxPagesToShow - 2); i <= totalPages; i++) {
        pageNumbers.push(createPageItem(i));
      }
    } else {
      const windowStart = currentPage - 1;
      const windowEnd = currentPage + 1;

      pageNumbers.push(createPageItem(1));
      pageNumbers.push(createEllipsis("ellipsis-left"));

      for (let i = windowStart; i <= windowEnd; i++) {
        pageNumbers.push(createPageItem(i));
      }

      pageNumbers.push(createEllipsis("ellipsis-right"));
      pageNumbers.push(createPageItem(totalPages));
    }

    return pageNumbers;
  };

  return (
    <div className="pagination">
      <ul>
        <li
          className={`prev ${currentPage === 1 ? "disabled" : ""}`}
          onClick={handlePrevClick}
        >
          <a href="/#" onClick={(e) => e.preventDefault()}>
            ◄
          </a>
        </li>
        {renderPageNumbers()}
        <li
          className={`next ${currentPage === totalPages ? "disabled" : ""}`}
          onClick={handleNextClick}
        >
          <a href="/#" onClick={(e) => e.preventDefault()}>
            ►
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Pagination;
