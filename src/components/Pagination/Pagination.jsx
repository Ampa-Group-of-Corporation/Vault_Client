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
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(
          <li
            key={i}
            className={currentPage === i ? "active" : ""}
            onClick={() => handleClick(i)}
          >
            <a href="#" onClick={(e) => e.preventDefault()}>
              {i}
            </a>
          </li>,
        );
      }
    } else {
      if (currentPage <= halfMaxPagesToShow) {
        for (let i = 1; i <= maxPagesToShow - 2; i++) {
          pageNumbers.push(
            <li
              key={i}
              className={currentPage === i ? "active" : ""}
              onClick={() => handleClick(i)}
            >
              <a href="/#" onClick={(e) => e.preventDefault()}>
                {i}
              </a>
            </li>,
          );
        }
        pageNumbers.push(
          <li key="ellipsis1" className="ellipsis">
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
          </li>,
        );
        pageNumbers.push(
          <li
            key={totalPages}
            className={currentPage === totalPages ? "active" : ""}
            onClick={() => handleClick(totalPages)}
          >
            <a href="/#" onClick={(e) => e.preventDefault()}>
              {totalPages}
            </a>
          </li>,
        );
      } else if (currentPage >= totalPages - halfMaxPagesToShow) {
        pageNumbers.push(
          <li
            key={1}
            className={currentPage === 1 ? "active" : ""}
            onClick={() => handleClick(1)}
          >
            <a href="/#" onClick={(e) => e.preventDefault()}>
              1
            </a>
          </li>,
        );
        pageNumbers.push(
          <li key="ellipsis2" className="ellipsis">
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
          </li>,
        );
        for (let i = totalPages - (maxPagesToShow - 3); i <= totalPages; i++) {
          pageNumbers.push(
            <li
              key={i}
              className={currentPage === i ? "active" : ""}
              onClick={() => handleClick(i)}
            >
              <a href="/#" onClick={(e) => e.preventDefault()}>
                {i}
              </a>
            </li>,
          );
        }
      } else {
        pageNumbers.push(
          <li
            key={1}
            className={currentPage === 1 ? "active" : ""}
            onClick={() => handleClick(1)}
          >
            <a href="/#" onClick={(e) => e.preventDefault()}>
              1
            </a>
          </li>,
        );
        pageNumbers.push(
          <li key="ellipsis3" className="ellipsis">
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
          </li>,
        );
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(
            <li
              key={i}
              className={currentPage === i ? "active" : ""}
              onClick={() => handleClick(i)}
            >
              <a href="/#" onClick={(e) => e.preventDefault()}>
                {i}
              </a>
            </li>,
          );
        }
        pageNumbers.push(
          <li key="ellipsis4" className="ellipsis">
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
            <FiberManualRecordIcon
              sx={{ fontSize: "0.35rem", color: "#e4bb6d" }}
            />
          </li>,
        );
        pageNumbers.push(
          <li
            key={totalPages}
            className={currentPage === totalPages ? "active" : ""}
            onClick={() => handleClick(totalPages)}
          >
            <a href="/#" onClick={(e) => e.preventDefault()}>
              {totalPages}
            </a>
          </li>,
        );
      }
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
 