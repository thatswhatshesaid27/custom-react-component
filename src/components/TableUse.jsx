// App.jsx
import React from "react";
import Table from "./Table";

const data = [
  { id: 1, name: "Yash", status: "Active", age: 24 },
  { id: 2, name: "Amit", status: "Inactive", age: 30 },
  { id: 3, name: "Riya", status: "Active", age: 27 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
  { id: 4, name: "Karan", status: "Pending", age: 22 },
];

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Name" },
  { key: "age", label: "Age" },
  {
    key: "status",
    label: "Status",
    render: (value) => (
      <span
        className={`px-2 py-1 rounded text-white ${
          value === "Active"
            ? "bg-green-500"
            : value === "Inactive"
            ? "bg-red-500"
            : "bg-yellow-500"
        }`}
      >
        {value}
      </span>
    ),
  },
  {
    key: "actions",
    label: "Actions",
    render: (_, row) => (
      <button
        onClick={() => alert(`Editing ${row.name}`)}
        className="px-2 py-1 bg-blue-500 text-white rounded"
      >
        Edit
      </button>
    ),
  },
];

export default function App() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-4">Reusable Table Component</h1>
      <Table columns={columns} data={data} />
    </div>
  );
}
