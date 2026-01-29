/* eslint-disable react/prop-types */
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // Import default CSS
import { FaSearch } from "react-icons/fa";
import { GrPowerReset } from "react-icons/gr";
import "./DateRange.css"; // Import custom CSS

const DateRangePicker = ({ onDateRangeChange }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (startDate && endDate) {
      onDateRangeChange(startDate, endDate);
    } else {
      alert("Please select both start and end dates.");
    }
  };

  const handleReset = () => {
    setStartDate(null);
    setEndDate(null);
    onDateRangeChange(null, null);
  };

  return (
    <div className="date-picker-container">
      <form onSubmit={handleSubmit} className="date-picker-form">
        <div className="date-input-container">
          <label htmlFor="date-range" className="date-label">
            Date Range
          </label>
          <div className="date-picker-wrapper">
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              placeholderText="Start Date"
              className="date-picker-input"
            />
            <span className="date-separator">-</span>
            <DatePicker
              selected={endDate}
              onChange={(date) => setEndDate(date)}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              minDate={startDate}
              placeholderText="End Date"
              className="date-picker-input"
            />
          </div>
        </div>
        <div className="date-picker-buttons">
          <button type="submit" className="btn-search">
            <FaSearch />
          </button>
          <button type="button" onClick={handleReset} className="btn-reset">
            <GrPowerReset />
          </button>
        </div>
      </form>
    </div>
  );
};

export default DateRangePicker;
