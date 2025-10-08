import React from "react";
import "../App.css";

const AutoComplete = () => {
  const arr = { 1: "here is 1", 2: "here is 2", 3: "here is 3" };

  return (
    <div>
      <input list="items" placeholder="Select item" />
      <datalist id="items">
        {Object.entries(arr).map((val, idx) => (
          <option key={idx} value={val} />
        ))}
      </datalist>
    </div>
  );
};

export default AutoComplete;
