import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Pagination.css";

function Button({ content, onClick, active, disabled }) {
  return (
    <button
      className={`pagination-button ${active ? "active" : ""} ${
        disabled ? "disabled" : ""
      }`}
      onClick={onClick}
      disabled={disabled}>
      {content}
    </button>
  );
}

function Pagination({
  gotoPage,
  canPreviousPage,
  canNextPage,
  pageCount,
  pageIndex,
}) {
  const renderPageLinks = () => {
    if (pageCount === 0) return null;
    const visiblePageButtonCount = 3;
    let numberOfButtons =
      pageCount < visiblePageButtonCount ? pageCount : visiblePageButtonCount;
    const pageIndices = [pageIndex];
    numberOfButtons--;
    [...Array(numberOfButtons)].forEach((_item, itemIndex) => {
      const pageNumberBefore = pageIndices[0] - 1;
      const pageNumberAfter = pageIndices[pageIndices.length - 1] + 1;
      if (
        pageNumberBefore >= 0 &&
        (itemIndex < numberOfButtons / 2 || pageNumberAfter > pageCount - 1)
      ) {
        pageIndices.unshift(pageNumberBefore);
      } else {
        pageIndices.push(pageNumberAfter);
      }
    });
    return pageIndices.map((pageIndexToMap) => (
      <li key={pageIndexToMap}>
        <Button
          content={pageIndexToMap + 1}
          onClick={() => gotoPage(pageIndexToMap)}
          active={pageIndex === pageIndexToMap}
        />
      </li>
    ));
  };

  return (
    <ul className="pagination-container">
      <li>
        <Button
          content={<FaChevronLeft />}
          onClick={() => gotoPage(0)}
          disabled={!canPreviousPage}
        />
      </li>
      {renderPageLinks()}
      <li>
        <Button
          content={<FaChevronRight />}
          onClick={() => gotoPage(pageCount - 1)}
          disabled={!canNextPage}
        />
      </li>
    </ul>
  );
}

function PaginationContainer({ pagination, setPagination }) {
  const [pageIndex, setPageIndex] = useState(pagination?.currentPage - 1 || 0);

  // Sinkronkan saat halaman dari luar berubah (tanpa efek tambahan).
  const [previousPage, setPreviousPage] = useState(pagination.currentPage);

  if (previousPage !== pagination.currentPage) {
    setPreviousPage(pagination.currentPage);
    setPageIndex(pagination.currentPage - 1);
  }

  return (
    <div className="pagination-wrapper">
      <Pagination
        gotoPage={(page) => {
          setPageIndex(page);
          setPagination((prev) => ({ ...prev, currentPage: page + 1 }));
        }}
        canPreviousPage={pageIndex > 0}
        canNextPage={pageIndex < pagination.totalPages - 1}
        pageCount={pagination.totalPages}
        pageIndex={pageIndex}
      />
    </div>
  );
}

export { PaginationContainer };
