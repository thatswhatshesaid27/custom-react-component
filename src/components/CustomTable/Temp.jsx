import React, { useState } from "react";

const CustomTable = ({ data = [], heading = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(3);
  const [search, setSearch] = useState("");

  const indexOfLastItem = currentPage * itemsPerPage;
  console.log("indexOfLastItem ", indexOfLastItem);
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  console.log("indexOfFirstItem", indexOfFirstItem);
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);
  console.log("currentItems", currentItems);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  console.log("TotalPages", totalPages);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const searching = () => {
    currentItems.filter((item) => {
      item.firstName || item.lastName === search;
    });
  };
  //   console.log(heading);

  return (
    <div className="flex justify-center flex-col items-center gap-2">
      <div className="mt-5 flex gap-2">
        {" "}
        <input
          type="text"
          className="border-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="p-2 bg-amber-100" onClick={searching}>
          Search
        </button>
      </div>

      <div>
        <table className="border-2 mt-5 box-border max-w-60 max-h-72">
          <thead className="p-2">
            {heading.map((item) => (
              <td className="p-2 font-bold">{item}</td>
            ))}
          </thead>
          <tbody>
            {currentItems.map((item) => (
              <tr className="border-2" key={item.id}>
                <td className="p-2">{item.id}</td>
                <td className="p-2">{item.firstName}</td>
                <td className="p-2">{item.lastName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className="bg-amber-400 p-1 hover:bg-blue-400"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => handlePageChange(i + 1)}
            disabled={currentPage === i + 1}
            className="cursor-pointer disabled:bg-blue-400 p-1"
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="bg-amber-400 p-1 hover:bg-blue-400"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CustomTable;
