
import React, { useEffect, useState } from "react";

function MasterTypeDetail() {

  // ================= STATES =================
  const [data, setData] = useState([]);
  const [masterTypes, setMasterTypes] = useState([]);

  const [id, setId] = useState(0);
  const [masterTypeId, setMasterTypeId] = useState(null);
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
    item.masterTypeName?.toLowerCase().includes(search.toLowerCase()) ||
    item.parentName?.toLowerCase().includes(search.toLowerCase())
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

  // ================= LOAD MASTER TYPES =================
  const loadMasterTypes = () => {
    fetch("https://api.ainaindia.org/api/MasterType/Index")
      .then((res) => res.json())
      .then((result) => setMasterTypes(result))
      .catch((err) => console.log(err));
  };

  // ================= LOAD DETAILS =================
  const loadData = () => {
    fetch("https://api.ainaindia.org/api/MasterTypeDetail/Index")
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadMasterTypes();
    loadData();
  }, []);

  // ================= EDIT =================
  const handleEdit = (id) => {
    fetch(`https://api.ainaindia.org/api/MasterTypeDetail/GetById/${id}`)
      .then((res) => res.json())
      .then((result) => {
        setId(result.id);
        setMasterTypeId(result.masterTypeId);
        setParentId(result.parentId);
        setName(result.name);
        setCode(result.code);
        setIsActive(result.isActive);
        setIsDelete(result.isDelete);
        setIsEdit(true);
      })
      .catch((err) => console.log(err));
  };

  // ================= RESET =================
  const resetForm = () => {
    setId(0);
    setMasterTypeId(null);
    setParentId(null);
    setName("");
    setCode("");
    setIsActive(1);
    setIsDelete(0);
    setIsEdit(false);
  };

  // ================= SUBMIT =================
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      masterTypeId: masterTypeId,
      parentId: parentId,
      name: name,
      code: code,
      isActive: Number(isActive),
      isDelete: Number(isDelete),
    };

    if (!isEdit) {
      fetch("https://api.ainaindia.org/api/MasterTypeDetail/Create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(() => {
          resetForm();
          loadData();
        });
    } else {
      fetch(`https://api.ainaindia.org/api/MasterTypeDetail/Update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(() => {
          resetForm();
          loadData();
        });
    }
  };

  // ================= DELETE =================
  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      fetch(`https://api.ainaindia.org/api/MasterTypeDetail/Delete/${id}`, {
        method: "DELETE",
      }).then(() => loadData());
    }
  };

  return (
    <div className="row">

      {/* ================= FORM ================= */}
      <div className="col-lg-12">
        <div className="card">
          <div className="card-body">
            <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
              style={{
                background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
            >
              {isEdit ? "Update MasterTypeDetail" : "Add MasterTypeDetail"}
            </h4>


            <form onSubmit={handleSubmit}>
              <div className="row">
                {/* SR NO */}
                <div className="col-md-6">
                  <label>Code</label>
                  <input
                    type="text"
                    className="form-control"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  {/* MASTER TYPE DROPDOWN */}
                  <label >MasterType</label>
                  <select
                    className="form-control"
                    value={masterTypeId ?? ""}
                    required
                    onChange={(e) =>
                      setMasterTypeId(
                        e.target.value === "" ? null : Number(e.target.value) 
                      )
                    }
                  >
                    <option value="">Select MasterType</option>
                    {masterTypes?.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
                {/* PARENT */}

                <div className="col-md-6">
                  <label >Parent</label>
                  <select
                    className="form-control"
                    value={parentId ?? ""}
                    onChange={(e) =>
                      setParentId(
                        e.target.value === "" ? null : Number(e.target.value)
                      )
                    }
                  >
                    <option value="">Select Parent</option>
                    {data?.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6"> 
                {/* NAME */}
                <label  >Name</label>
                <input
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)} required
                />
               </div>
              <div className="col-md-4">
                {/* IS ACTIVE */}
                <label className="mt-2">IsActive</label>
                <div>
                  <input
                    type="radio"
                    checked={isActive === 1}
                    onChange={() => setIsActive(1)}
                  />{" "}
                  Yes
                  <input
                    className="mx-2"
                    type="radio"
                    checked={isActive === 0}
                    onChange={() => setIsActive(0)}
                  />{" "}
                  No
 
                </div>
                </div>
                </div>

              {/* BUTTON */}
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
      </div >

    {/* ================= TABLE ================= */ }
    <div div div className = "col-lg-12" >
      <div className="card">
        <div className="card-body">
          <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
            style={{
              background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
            }}
          >
            MasterTypeDetail List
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
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Sr</th>
                  <th>Name</th>
                  <th>Parent Name</th>
                  <th>Master</th>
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
                      <td>{item.parentName}</td>
                      <td>{item.masterTypeName}</td>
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
      </div >

    </div >
  );
}

export default MasterTypeDetail;

