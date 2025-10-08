import React, { useState } from "react";

const CustomTable = ({ data = [], heading = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [sort, setSort] = useState(true);
  const [choose, setChoose] = useState("id");

  const sorting = (property) => {
    var sortOrder = 1;
    if (property[0] === "-") {
      sortOrder = -1;
      property = property.substr(1);
    }
    return function (a, b) {
      var result =
        a[property] < b[property] ? -1 : a[property] > b[property] ? 1 : 0;
      return result * sortOrder;
    };
  };

  const q = String(appliedSearch).trim().toLowerCase();
  const filteredData = q
    ? data.filter((item) => {
        const id = String(item.id).toLowerCase();
        const first = String(item.firstName).toLowerCase();
        const last = String(item.lastName).toLowerCase();
        return id.includes(q) || first.includes(q) || last.includes(q);
      })
    : data;

  sort ? filteredData.sort(sorting(choose)) : data;

  const totalPages = Math.floor(filteredData.length / itemsPerPage);
  console.log("Total Pages", totalPages);
  const indexOfLastItem = currentPage * itemsPerPage;
  //   console.log("indexOfLastItem", indexOfLastItem);
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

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

  const handleSearchClick = () => {
    setAppliedSearch(search);
  };

  return (
    <div className="flex justify-center flex-col items-center gap-2">
      <div className="mt-5 flex gap-2">
        <input
          type="text"
          className="border-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search"
        />
        <button className="p-2 bg-amber-100" onClick={handleSearchClick}>
          Search
        </button>
      </div>

      <div className="flex gap-2">
        <label htmlFor="">Sort:</label>
        <select
          value={choose}
          onChange={(e) => setChoose(String(e.target.value))}
          className="border-2"
        >
          <option value="id">ID</option>
          <option value="firstName">First Name</option>
          <option value="lastName">Last Name</option>
        </select>
      </div>

      <div>
        <table className="border-2 mt-5 box-border max-w-60 max-h-72">
          <thead className="p-2">
            <tr>
              {heading.map((h) => (
                <th className="p-2 font-bold" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((item) => (
                <tr className="border-2" key={item.id}>
                  <td className="p-2">{item.id}</td>
                  <td className="p-2">{item.firstName}</td>
                  <td className="p-2">{item.lastName}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={heading.length} className="p-2 text-center">
                  No results
                </td>
              </tr>
            )}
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
