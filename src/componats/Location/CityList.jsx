import React, { useEffect, useState } from "react";

function CityList() {
  // ================= STATES =================
  const [data, setData] = useState([]);

  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [id, setId] = useState(0);

  const [stateId, setStateId] = useState(null);
  const [districtId, setDistrictId] = useState(null);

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


  // ================= LOAD STATES =================
  const loadStates = () => {
    fetch("https://api.ainaindia.org/api/District/GetState")
      .then((res) => res.json())
      .then((res) => setStates(res));
  };

  // ================= LOAD DISTRICTS =================
  const loadDistricts = async (stateId) => {
    if (!stateId) {
      setDistricts([]);
      return;
    }

    const res = await fetch(
      `https://api.ainaindia.org/api/City/GetDistrict/${stateId}`
    );
    const data = await res.json();
    setDistricts(data);
  };

  // ================= LOAD LIST =================
  const loadData = () => {
    fetch("https://api.ainaindia.org/api/City/Index")
      .then((res) => res.json())
      .then((res) => setData(res));
  };

  useEffect(() => {
    loadStates();
    loadData();
  }, []);

  // ================= STATE CHANGE =================
  const handleStateChange = async (e) => {
    const val = e.target.value ? Number(e.target.value) : null;

    setStateId(val);
    setDistrictId(null);

    await loadDistricts(val);
  };

  // ================= RESET =================
  const resetForm = () => {
    setId(0);
    setStateId(null);
    setDistrictId(null);
    setCode("");

    setName("");

    setIsActive(1);
    setIsEdit(false);
    setDistricts([]);
  };

  // ================= EDIT (GETBYID ONLY) =================
  const handleEdit = async (id) => {
    const res = await fetch(
      `https://api.ainaindia.org/api/city/GetById/${id}`
    );

    const data = await res.json();

    // ===== fill form from API ONLY =====
    setId(data.id);
    setCode(data.code);

    setName(data.name);

    setIsActive(data.isActive);
    setIsEdit(true);

    // ===== STATE SET FIRST =====
    setStateId(data.stateId);

    // ===== LOAD DISTRICTS BASED ON STATE =====
    const dRes = await fetch(
      `https://api.ainaindia.org/api/City/GetDistrict/${data.stateId}`
    );

    const dData = await dRes.json();
    setDistricts(dData);

    // ===== THEN SET DISTRICT =====
    setDistrictId(data.parentId);
  };

  // ================= SUBMIT =================
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      id: id,
      stateId: stateId,
      parentId: districtId,
      code: code,

      name: name,

      isActive: Number(isActive),
    };

    fetch(
      `https://api.ainaindia.org/api/city/${isEdit ? `Update/${id}` : "Create"
      }`,
      {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    ).then(() => {
      resetForm();
      loadData();
    });
  };

  // ================= DELETE =================
  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      fetch(`https://api.ainaindia.org/api/City/Delete/${id}`, {
        method: "DELETE",
      }).then(() => loadData());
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
                background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
            >
              {isEdit ? "Update Block" : "Add Block"}
            </h4>


            <form onSubmit={handleSubmit}>
              <div className="row">

                <div className="col-md-6">
                  <label>State</label>
                  <select
                    className="form-control"
                    value={stateId ?? ""}
                    required
                    onChange={handleStateChange}
                  >
                    <option value="">Select State</option>
                    {states.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label>District</label>
                  <select
                    className="form-control"
                    value={districtId ?? ""}
                    required
                    onChange={(e) =>
                      setDistrictId(
                        e.target.value ? Number(e.target.value) : null
                      )
                    }
                  >
                    <option value="">Select District</option>
                    {districts.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label>Code</label>
                  <input
                    className="form-control"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </div>



                <div className="col-md-6">
                  <label>Name</label>
                  <input
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)} required
                  />
                </div>

                <div className="col-md-12">
                  <label>Is Active</label>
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
                </div>

              </div>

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
                background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
            >
              Block List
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
                    <th>Code</th>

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

    </div>
  );
}

export default CityList;