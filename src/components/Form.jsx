import { useState } from "react";
import React from "react";

const Form = () => {
  const [memberData, setMemberData] = useState({
    Fullname: "",
    Age: "",
    EmailID: "",
    Mobile: "",
    Address: "",
  });

  const [validation, setValidation] = useState({
    Fullname: false,
    Age: false,
    EmailID: false,
    Mobile: false,
    Address: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMemberData({ ...memberData, [name]: value });

    if (value.trim() !== "") {
      setValidation((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newValidation = {
      Fullname: !memberData.Fullname.trim(),
      Age: !memberData.Age.trim(),
      EmailID:
        !memberData.EmailID.trim() ||
        !memberData.EmailID.includes("@") ||
        !memberData.EmailID.includes("."),
      Mobile: !memberData.Mobile.trim(),
      Address: !memberData.Address.trim(),
    };
    setValidation(newValidation);

    const hasError = Object.values(newValidation).some((val) => val);
    console.log(hasError);
    if (!hasError) {
      console.log("Submitted data:", memberData);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-amber-300 p-6 rounded max-w-md w-full space-y-4"
      >
        <h1 className="text-lg font-bold">Form</h1>

        <div className="flex flex-col">
          <label>Fullname</label>
          <input
            name="Fullname"
            placeholder="Member Fullname"
            value={memberData.Fullname}
            onChange={handleChange}
            className={`p-2 border rounded ${
              validation.Fullname ? "border-red-600" : ""
            }`}
          />
          {validation.Fullname && (
            <p className="text-red-500">Full name is required</p>
          )}
        </div>

        <div className="flex flex-col">
          <label>Age</label>
          <input
            type="number"
            name="Age"
            placeholder="Member Age"
            value={memberData.Age}
            onChange={handleChange}
            className={`p-2 border rounded ${
              validation.Age ? "border-red-600" : ""
            }`}
          />
          {validation.Age && <p className="text-red-500">Age is required</p>}
        </div>

        <div className="flex flex-col">
          <label>Email ID</label>
          <input
            name="EmailID"
            placeholder="Member Email ID"
            value={memberData.EmailID}
            onChange={handleChange}
            className={`p-2 border rounded ${
              validation.EmailID ? "border-red-600" : ""
            }`}
          />
          {validation.EmailID && (
            <p className="text-red-500">Valid email is required</p>
          )}
        </div>

        <div className="flex flex-col">
          <label>Mobile no</label>
          <input
            name="Mobile"
            placeholder="Member Mobile"
            value={memberData.Mobile}
            onChange={handleChange}
            className={`p-2 border rounded ${
              validation.Mobile ? "border-red-600" : ""
            }`}
          />
          {validation.Mobile && (
            <p className="text-red-500">Mobile is required</p>
          )}
        </div>

        <div className="flex flex-col">
          <label>Address</label>
          <textarea
            name="Address"
            placeholder="Member Address"
            value={memberData.Address}
            onChange={handleChange}
            className={`p-2 border rounded ${
              validation.Address ? "border-red-600" : ""
            }`}
          />
          {validation.Address && (
            <p className="text-red-500">Address is required</p>
          )}
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
