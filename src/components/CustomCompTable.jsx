import React from "react";

const CustomCompTable = () => {
  let arr = [
    { id: 1, firstName: "Yash", lastName: "Dubale" },
    { id: 2, firstName: "xyz", lastName: "abc" },
    { id: 3, firstName: "abc", lastName: "xyz" },
    { id: 4, firstName: "lmn", lastName: "pqr" },
    { id: 5, firstName: "efg", lastName: "hij" },
  ];
  console.log(arr);
  return (
    <div className="flex justify-center">
      <table className="border-2 mt-5">
        <thead className="p-2">
          <tr className="border-2 p-2">
            <th className="p-2">ID</th>
            <th className="p-2">FirstName</th>
            <th className="p-2">LastName</th>
          </tr>
        </thead>
        <tbody>
          {arr.map((item) => (
            <tr className="border-2" key={item.id}>
              <td className="p-2">{item.id}</td>
              <td className="p-2">{item.firstName}</td>
              <td className="p-2">{item.lastName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomCompTable;
