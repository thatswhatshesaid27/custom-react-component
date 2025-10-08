import React from "react";
import CustomTable from "./CustomTable";

const TableUseNew = () => {
  const arr = [
    { id: 1, firstName: "Yash", lastName: "Dubale" },
    { id: 2, firstName: "xyz", lastName: "abc" },
    { id: 3, firstName: "abc", lastName: "xyz" },
    { id: 4, firstName: "lmn", lastName: "pqr" },
    { id: 5, firstName: "efg", lastName: "hij" },
    { id: 6, firstName: "John", lastName: "Doe" },
    { id: 7, firstName: "Max", lastName: "Verstappen" },
    { id: 8, firstName: "Lewis", lastName: "Hammilton" },
    { id: 9, firstName: "Charles", lastName: "leClerc" },
    { id: 10, firstName: "Carlos", lastName: "Sainz" },
    { id: 11, firstName: "Roman", lastName: "Reigns" },
    { id: 12, firstName: "Tripple", lastName: "H" },
    { id: 13, firstName: "Dave", lastName: "Batista" },
    { id: 14, firstName: "Great", lastName: "Khali" },
    { id: 15, firstName: "Big", lastName: "Show" },
  ];

  const heading = ["id", "firstName", "lastName"];
  return (
    <div>
      <CustomTable data={arr} heading={heading} />
    </div>
  );
};

export default TableUseNew;
