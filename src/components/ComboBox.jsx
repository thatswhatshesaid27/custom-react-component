import React, { useState } from "react";

const ComboBox = () => {
  const obj = { 1: "this is one", 2: "this is 2", 3: "this is 3 " };
  const [input, setInput] = useState("");
  const [showVal, setShowVal] = useState(false);

  const filteredArray = input
    ? obj.filter((item) =>
        item.name.toLowerCase().includes(input.toLowerCase())
      )
    : obj;

  console.log(filteredArray);
  return (
    <div>
      <input
        type="text"
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a value"
        onFocus={setShowVal(true)}
      />

      {/* {showVal && <ul>{}</ul>} */}
    </div>
  );
};

export default ComboBox;
