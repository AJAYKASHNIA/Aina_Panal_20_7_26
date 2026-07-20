
import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"
function WebsiteDataList() {
const [data, setData] = useState([]);
  const navigate = useNavigate()
    // ================= SEARCH & PAGINATION =================
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  // ================= SEARCH FILTER =================
  const filteredData = data.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.productTypeName?.toLowerCase().includes(search.toLowerCase()) ||
    item.shortName?.toLowerCase().includes(search.toLowerCase())
  );

  // ================= PAGINATION =================
  const pageCount =
    rowsPerPage === "All"
      ? 1
      : Math.ceil(filteredData.length / rowsPerPage);

  const paginatedData =
    rowsPerPage === "All"
      ? filteredData
      : filteredData.slice(
        currentPage * rowsPerPage,
        currentPage * rowsPerPage + rowsPerPage
      );

  // ================= UI =================
  // ================= STATES =================
  
  const handleEdit = (id) => {
    navigate(`/websitesdataupdate/${id}`)
  }
  const loadData = () => {
    fetch("https://api.ainaindia.org/api/Website/Index")
      .then((res) => res.json())
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `https://api.ainaindia.org/api/Website/Delete/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      alert("Record deleted successfully");

      loadData();
    } catch (error) {
      console.error("Delete Error:", error);
      alert("Something went wrong");
    }
  };


  const ToggleStatus = async (id, status) => {
    try {
      const response = await fetch(
        `https://api.ainaindia.org/api/Website/ToggleStatus?id=${id}&Status=${status}`,
        {
          method: "PUT",
        }
      );

      const result = await response.json();

      if (response.ok) {
        alert(result.message || "Status Updated Successfully");
        loadData(); // data reload
      } else {
        alert(result.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Status Update Error:", error);
      alert("API Error");
    }
  };


  return (




    <div>
      <div className="col-lg-12 grid-margin stretch-card">
        <div className="card">
          <div className="card-body">
            <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
              style={{
                background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
            >
              Member Request List
            </h4>

            <p className="card-description">   <code> </code>
            </p>
              {/* SEARCH + SHOW */}
            <div className="d-flex justify-content-between align-items-center mb-3">

              <div style={{ width: "250px" }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search Here..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(0);
                  }}
                />
              </div>

              <div className="d-flex align-items-center">

                <span className="me-2">Show</span>

                <select
                  className="form-select form-select-sm"
                  style={{ width: "90px" }}
                  value={rowsPerPage}
                  onChange={(e) => {
                    const value =
                      e.target.value === "All"
                        ? "All"
                        : Number(e.target.value);

                    setRowsPerPage(value);
                    setCurrentPage(0);
                  }}
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                  <option value="All">All</option>
                </select>

                <span className="ms-2">entries</span>

              </div>

            </div>
            <div className="table-responsive">
              <table className="table   table-bordered table-hover">
                <thead>
                  <tr>
                    <th>Sr.No.</th>

                    <th>Name</th>
                    <th>Product Type</th>
                    <th>Status</th>
                    {/* <th>Photo </th> */}

                    <th>Action</th>

                  </tr>
                </thead>
                <tbody>

                 {paginatedData.length > 0 ? (
                  paginatedData.map((item, index) => (
                    <tr key={item.id}>
                    <td>
                        {rowsPerPage === "All"
                          ? index + 1
                          : currentPage * rowsPerPage + index + 1}
                      </td>



                      <td>{item.name}</td>
                      <td>{item.productTypeName}</td>

                      <td>
                        {item.status === 1 ? (
                          <button
                            className="btn btn-warning btn-sm mx-1 my-1"
                            onClick={() => ToggleStatus(item.id, 0)}
                          >
                            Active
                          </button>
                        ) : (
                          <button
                            className="btn btn-danger btn-sm mx-1 my-1"
                            onClick={() => ToggleStatus(item.id, 1)}
                          >
                            Inactive
                          </button>
                        )}
                      </td>

                      {/* <td>
                      <img src={item.productCategoryDocuments.path} alt="Photo" style={{ width: '100px', height: '100px' }} />
                    </td> */}


                      <td>

                        <button
                          className="btn btn-primary"
                          onClick={() => handleEdit(item.id)}
                        >
                          <i className="fa fa-edit"></i>
                        </button>

                        <button
                          className="btn btn-danger mx-2"
                          onClick={() =>
                            handleDelete(item.id)
                          }
                        >
                          <i className="fa fa-trash-o"></i>
                        </button>

                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No Data Found
                    </td>
                  </tr>
                )}

                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>



  )
}

export default WebsiteDataList