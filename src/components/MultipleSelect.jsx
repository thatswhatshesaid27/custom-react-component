import React, { useState } from "react";
import Select from "react-select";

const MultipleSelect = () => {
  const players = {
    1: "Virat Kohli",
    2: "Rohit Sharma",
    3: "KL Rahul",
    4: "Shubhman Gill",
    6: "Rishabh Pant",
  };

  const options = Object.entries(players).map(([value, label]) => ({
    value,
    label,
  }));

  const [player, setSelectedPlayer] = useState("");

  const handleChange = (val) => {
    const values = val ? val.map((item) => item.value) : [];
    setSelectedPlayer(val);
  };

  return (
    <div className="flex flex-col items-center">
      <Select
        options={options}
        isMulti
        onChange={handleChange}
        placeholder="Select player"
        className="mt-2 "
      />
    </div>
  );
};

export default MultipleSelect;
