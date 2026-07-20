import React, { useEffect, useState } from "react";
import api from "../../api";
function MasterType() {
  const [data, setData] = useState([]);
  const [id, setId] = useState(0);
  const [parentId, setParentId] = useState(null);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [isActive, setIsActive] = useState(1);
  const [isDelete, setIsDelete] = useState(0);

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

  // ================= LOAD LIST =================
  const loadData = async () => {
    try {
      const res = await api.get(
        "MasterType/Index"
      );

      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ================= GET BY ID (EDIT) =================
  const handleEdit = async (id) => {
    try {
      const res = await api.get(`/MasterType/GetById/${id}`);

      const result = res.data;

      setId(result.id);
      setParentId(result.parentId);
      setName(result.name);
      setCode(result.code);
      setIsActive(result.isActive);
      setIsDelete(result.isDelete);
      setIsEdit(true);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= RESET FORM =================
  const resetForm = () => {
    setId(0);
    setParentId(0);
    setName("");
    setCode("");
    setIsActive(1);
    setIsDelete(0);
    setIsEdit(false);
  };

  // ================= CREATE + UPDATE =================
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      parentId: parentId,
      name: name,
      code: code,
      isActive: Number(isActive),
      isDelete: Number(isDelete),
    };

    // CREATE
    if (!isEdit) {
      fetch("https://api.ainaindia.org/api/MasterType/Create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })
        .then((res) => res.json())
        .then(() => {
          resetForm();
          loadData();
        })
        .catch((err) => console.log(err));
    }

    // UPDATE
    else {
      fetch(`https://api.ainaindia.org/api/MasterType/Update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })
        .then((res) => res.json())
        .then(() => {
          resetForm();
          loadData();
        })
        .catch((err) => console.log(err));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure want to delete this record?")) {
      fetch(`https://api.ainaindia.org/api/MasterType/Delete/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then(() => {
          loadData(); // refresh list
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <div className="row">

      {/* ================= FORM ================= */}
      <div className="col-lg-5">
        <div className="card">
          <div className="card-body">
            <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
              style={{
                background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
            >
              {isEdit ? "Update MasterType" : "Add MasterType"}
            </h4>


            <form onSubmit={handleSubmit}>
              {/* SrNo */}


              {/* SR NO */}
              <div className="col-md-12">
                <div className="form-group">
                  <label>Code</label>
                  <input
                    type="text"
                    className="form-control mt-2"
                    placeholder="Enter Code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </div>
              </div>

              {/* Parent */}
              <div className="col-md-12">
                <div className="form-group">
                  <label>Parent</label>

                  <select
                    className="form-control mt-2"
                    value={parentId ?? ""}
                    onChange={(e) => {
                      const val = e.target.value;

                      setParentId(val === "" ? null : Number(val));
                    }}
                  >
                    <option value="">-- Select Parent --</option>

                    {data?.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>

                </div>
              </div>

              {/* NAME */}
              <div className="col-md-12">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    className="form-control mt-2"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)} required
                  />
                </div>
              </div>

              {/* IsActive */}
              <div className="col-md-12">
                <div className="form-group">
                  <label>IsActive</label>

                  <div className="d-flex align-items-center gap-3">

                    {/* YES */}
                    <div>
                      <input
                        className="mx-2"
                        type="radio"
                        name="isActive"
                        value="1"
                        checked={isActive === 1}
                        onChange={(e) => setIsActive(Number(e.target.value))}
                      />
                      Yes
                    </div>

                    {/* NO */}
                    <div>
                      <input
                        className="mx-2"
                        type="radio"
                        name="isActive"
                        value="0"
                        checked={isActive === 0}
                        onChange={(e) => setIsActive(Number(e.target.value))}
                      />
                      No
                    </div>

                  </div>
                </div>
              </div>



              {/* BUTTON */}
              <button className="btn btn-primary mt-3" type="submit">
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
                background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
            >
              MasterType List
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
            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead>
                  <tr>
                    <th>Sr.No</th>
                    <th>Name</th>

                    <th>IsActive</th>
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

                      <td>{item.isActive ? "Yes" : "No"}</td>

                      <td>
                        <button
                          className="btn btn-primary mx-1"
                          onClick={() => handleEdit(item.id)}
                        >
                          <i className="fa fa-edit"></i>
                        </button>

                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => handleDelete(item.id)}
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
  );
}

export default MasterType;