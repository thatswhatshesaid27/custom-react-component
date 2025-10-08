import React, { useState } from "react";

const MultipleSelect_Plain = () => {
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
  const [selectedItem, setSelectedItem] = useState(-1);
  const [arr, setArr] = useState([]);

  const filterVal = val
    ? Object.entries(obj).filter(([, value]) =>
        value.toLowerCase().includes(val.toLowerCase())
      )
    : Object.entries(obj);

  const handleChange = (inputVal) => {
    setVal(inputVal);
    setShowVal(true);
    setSelectedItem(-1);
  };

  const handleSelect = (value) => {
    setVal("");
    if (!arr.includes(value)) {
      setArr([...arr, value]);
    }

    setShowVal(true);
    // setSelectedItem(-1);
  };

  console.log(arr);

  const handleKeyDown = (e) => {
    if (!showVal || filterVal.length === 0) return;

    if (e.key === "ArrowDown") {
      setSelectedItem((prev) => (prev < filterVal.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      setSelectedItem((prev) => (prev > 0 ? prev - 1 : filterVal.length - 1));
    } else if (e.key === "Enter" && selectedItem >= 0) {
      handleSelect(filterVal[selectedItem][1]);
    }
  };

  const handleRemove = (ele) => {
    console.log("removing element", ele);
    setArr(arr.filter((x) => ele !== x));
    setShowVal(false);
  };

  return (
    <div className="flex justify-center items-center p-4 flex-col">
      <div className="bg-zinc-900 max-w-300">
        <div className="box-border">
          <div className="flex gap-2 max-h-70  ">
            {arr.map((val) => (
              <button
                className="bg-gray-900 text-white p-1 rounded-2xl mb-2 max-w-40  max-h-20 text-sx "
                onClick={() => {
                  handleRemove(val);
                }}
              >{`${val} X`}</button>
            ))}
          </div>
          <input
            type="text"
            value={val}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Enter player"
            className=" bg-zinc-900 p-2 text-white border-0 w-200"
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
          <ul className="bg-gray-900 text-left p-2 w-200 max-h-70     overflow-y-auto text-white mt-1">
            {filterVal.length ? (
              filterVal.map(([key, value], index) => (
                <li
                  key={key}
                  className={`cursor-pointer p-1 ${
                    index === selectedItem ? "bg-blue-600" : "hover:bg-blue-600"
                  }`}
                  onClick={() => handleSelect(value)}
                >
                  {value}
                </li>
              ))
            ) : (
              <div className="text-gray-400">No match found</div>
            )}
          </ul>
        )}
      </div>
    </div>
  );
};

export default MultipleSelect_Plain;
