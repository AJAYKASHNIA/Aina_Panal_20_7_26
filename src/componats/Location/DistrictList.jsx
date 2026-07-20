import React, { useEffect, useState } from "react";

function DistrictList() {
  // ================= STATES =================
  const [data, setData] = useState([]);
  const [states, setState] = useState([]);
  const [id, setId] = useState(0);
  const [parentId, setParentId] = useState(null);

  const [code, setCode] = useState("");

  const [name, setName] = useState("");


  const [isActive, setIsActive] = useState(1);
  const [isEdit, setIsEdit] = useState(false);
  // ================= SEARCH & PAGINATION =================
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  // ================= SEARCH FILTER =================
  const filteredData = data.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.code?.toLowerCase().includes(search.toLowerCase()) ||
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

  // ================= LOAD State =================
  const loadStateddl = () => {
    fetch("https://api.ainaindia.org/api/District/GetState")
      .then((res) => res.json())
      .then((result) => setState(result))
      .catch((err) => console.log(err));
  };
  // ================= LOAD =================
  const loadData = () => {
    fetch("https://api.ainaindia.org/api/District/Index")
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadStateddl();
    loadData();
  }, []);

  // ================= EDIT =================
  const handleEdit = (id) => {
    fetch(`https://api.ainaindia.org/api/District/GetById/${id}`)
      .then((res) => res.json())
      .then((res) => {
        setId(res.id);
        setParentId(res.parentId);
        setCode(res.code);

        setName(res.name);

        setIsActive(res.isActive);
        setIsEdit(true);
      });
  };

  // ================= RESET =================
  const resetForm = () => {
    setId(0);
    setParentId(null);
    setCode("");

    setName("");

    setIsActive(1);
    setIsEdit(false);
  };

  // ================= SUBMIT (CREATE / UPDATE) =================
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      parentId: parentId ?? null,
      code: code,

      name: name,

      isActive: Number(isActive)
    };

    const url = isEdit
      ? `https://api.ainaindia.org/api/District/Update/${id}`
      : `https://api.ainaindia.org/api/District/Create`;

    const method = isEdit ? "PUT" : "POST";

    fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })
      .then((res) => res.json())
      .then(() => {
        resetForm();
        loadData();
      })
      .catch((err) => console.log(err));
  };

  // ================= DELETE =================
  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      fetch(`https://api.ainaindia.org/api/District/Delete/${id}`, {
        method: "DELETE"
      })
        .then(() => loadData())
        .catch((err) => console.log(err));
    }
  };

  // ================= UI =================
  return (
    <div className="row">

      {/* ================= FORM ================= */}
      <div className="col-lg-5">
        <div className="card">
          <div className="card-body">
            <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
              style={{
                background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72) )",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
            >
              {isEdit ? "Update District" : "Add District"}
            </h4>


            <form onSubmit={handleSubmit}>



              {/* PARENT */}
              <label className="mt-2">State</label>
              <select
                className="form-control"
                value={parentId ?? ""}
                required
                onChange={(e) =>
                  setParentId(e.target.value ? Number(e.target.value) : null)
                }
              >
                <option value="">Select State</option>
                {states.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
              {/* CODE */}
              <label className="mt-2">Code</label>
              <input
                className="form-control"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />



              {/* NAME */}
              <label className="mt-2">Name</label>
              <input
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)} required
              />



              {/* ACTIVE */}
              <label className="mt-2">Is Active</label>
              <div>
                <input
                  type="radio"
                  checked={isActive === 1}
                  onChange={() => setIsActive(1)}
                /> Yes

                <input
                  className="mx-2"
                  type="radio"
                  checked={isActive === 0}
                  onChange={() => setIsActive(0)}
                /> No
              </div>

              {/* BUTTONS */}
              <button className="btn btn-primary mt-3">
                {isEdit ? "Update" : "Submit"}
              </button>

              <button
                type="button"
                className="btn btn-light mt-3 mx-2"
                onClick={resetForm}
              >
                Cancel
              </button>

            </form>

          </div>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="col-lg-7">
        <div className="card">
          <div className="card-body">
            <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
              style={{
                background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72) )",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
            >
              District List
            </h4>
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

            <table className="table table-bordered table-hover">
              <thead>
                <tr>
                  <th>Sr</th>
                  <th>Name</th>
                  <th>Code</th>

                  <th>Active</th>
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
                    <td>{item.code}</td>

                    <td>{item.isActive ? "Yes" : "No"}</td>

                    <td>
                      <button
                        className="btn btn-primary"
                        onClick={() => handleEdit(item.id)}
                      >
                        <i class="fa fa-edit"></i>
                      </button>

                      <button
                        className="btn btn-danger mx-2"
                        onClick={() => handleDelete(item.id)}
                      >
                        <i class="fa fa-trash-o"></i>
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
  );
}

export default DistrictList