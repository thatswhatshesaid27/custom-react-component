import React, { useState } from "react";

const CustomComp = () => {
  const obj = {
    1: "Virat Kohli",
    2: "Rohit Sharma",
    3: "Shubhman Gill",
    4: "Suryakumar Yadav",
    5: "Ravindra Jadeja",
    6: "KL Rahul",
    7: "Rishabh Pant",
    8: "Jasprit Bumrah",
    9: "Axar Patel",
  };

  const [val, setVal] = useState("");
  const [showVal, setShowVal] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(0);

  const filterVal = val
    ? Object.entries(obj).filter(([key, value]) =>
        value.toLowerCase().includes(val.toLowerCase())
      )
    : Object.entries(obj);

  const handleChange = (inputVal) => {
    setVal(inputVal);
    setShowVal(true);
    setHighlightIndex(0);
  };

  const handleSelect = (value) => {
    setVal(value);
    setShowVal(false);
  };

  const handleKeyDown = (e) => {
    if (!showVal) return;

    if (e.key === "ArrowDown") {
      setHighlightIndex((prev) => (prev < filterVal.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      setHighlightIndex((prev) => (prev > 0 ? prev - 1 : filterVal.length - 1));
    } else if (e.key === "Enter") {
      const selected = filterVal[highlightIndex];
      if (selected) handleSelect(selected[1]);
    }
  };

  return (
    <div className="flex justify-center items-center p-4 flex-col">
      <div>
        <div>
          <input
            type="text"
            value={val}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Enter player"
            className="border-2 bg-zinc-900 p-2 text-white border-blue-900"
            onFocus={() => setShowVal(true)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="p-2 text-white bg-zinc-900 border-2 border-blue-900"
            onClick={() => setVal("")}
          >
            X
          </button>
        </div>

        {showVal && (
          <div className="bg-gray-900 text-left p-2 w-62 max-h-30 overflow-y-auto text-white mt-1 over">
            {filterVal.length ? (
              filterVal.map(([key, value], index) => (
                <li
                  key={key}
                  className={`cursor-pointer p-1 ${
                    index === highlightIndex ? "bg-red-400" : "hover:bg-red-400"
                  }`}
                  onClick={() => handleSelect(value)}
                >
                  {value}
                </li>
              ))
            ) : (
              <div className="text-gray-400">No match found</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomComp;
