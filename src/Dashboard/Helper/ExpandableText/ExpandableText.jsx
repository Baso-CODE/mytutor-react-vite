/* eslint-disable react/prop-types */
import React, { useState } from "react";
import "./ExpandableText.css"; // Import file CSS terpisah

const ExpandableText = ({ text = "", maxLength }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const truncatedText =
    text && text.length > maxLength && !isExpanded
      ? text.slice(0, maxLength) + "..."
      : text;

  return (
    <div className="expandable-text">
      <p className={`text-content ${isExpanded ? "expanded" : "collapsed"}`}>
        {truncatedText || "No text available"}
      </p>
      {text && text.length > maxLength && (
        <button onClick={handleToggle} className="toggle-button">
          {isExpanded ? "Sembunyikan" : "Selengkapnya"}
        </button>
      )}
    </div>
  );
};

export default ExpandableText;
