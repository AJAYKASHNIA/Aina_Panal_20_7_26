 import React, { useEffect, useState } from "react";

function CityList() {

  // ================= STATES =================
  const [data, setData] = useState([]);

  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [cities, setCities] = useState([]);

  const [id, setId] = useState(0);

  const [stateId, setStateId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [cityId, setCityId] = useState("");

  const [code, setCode] = useState("");
  const [shortName, setShortName] = useState("");
  const [name, setName] = useState("");
  const [srNo, setSrNo] = useState("");

  const [isActive, setIsActive] = useState(1);
  const [isEdit, setIsEdit] = useState(false);

  // ================= LOAD STATES =================
  const loadStates = () => {
    fetch("https://api.ainaindia.org/api/District/GetState")
      .then((res) => res.json())
      .then((res) => setStates(res))
      .catch((err) => console.log(err));
  };

  // ================= LOAD DISTRICTS =================
  const loadDistricts = async (stateId) => {

    if (!stateId) {
      setDistricts([]);
      return;
    }

    try {

      const res = await fetch(
        `https://api.ainaindia.org/api/City/GetDistrict/${stateId}`
      );

      const result = await res.json();

      setDistricts(result);

    } catch (err) {
      console.log(err);
    }
  };

  // ================= LOAD CITIES =================
  const loadCities = async (districtId) => {

    if (!districtId) {
      setCities([]);
      return;
    }

    try {

      const res = await fetch(
        `https://api.ainaindia.org/api/Block/GetCity/${districtId}`
      );

      const result = await res.json();

      setCities(result);

    } catch (err) {
      console.log(err);
    }
  };

  // ================= LOAD LIST =================
  const loadData = () => {
    fetch("https://api.ainaindia.org/api/Block/Index")
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.log(err));
  };

  // ================= FIRST LOAD =================
  useEffect(() => {
    loadStates();
    loadData();
  }, []);

  // ================= STATE CHANGE =================
  const handleStateChange = async (e) => {

    const val = e.target.value;

    setStateId(val);

    // reset
    setDistrictId("");
    setCityId("");

    setCities([]);

    await loadDistricts(val);
  };

  // ================= DISTRICT CHANGE =================
  const handleDistrictChange = async (e) => {

    const val = e.target.value;

    setDistrictId(val);

    // reset city
    setCityId("");

    await loadCities(val);
  };

  // ================= CITY CHANGE =================
  const handleCityChange = (e) => {
    setCityId(e.target.value);
  };

  // ================= EDIT =================
  const handleEdit = async (id) => {

    try {

      // ================= GET BY ID =================
      const res = await fetch(
        `https://api.ainaindia.org/api/block/GetById/${id}`
      );

      const item = await res.json();

      // ================= BASIC =================
      setId(item.id);

      setCode(item.code || "");
      setShortName(item.shortName || "");
      setName(item.name || "");
      setSrNo(item.srNo || "");

      setIsActive(item.isActive);

      // =====================================
      // STEP 1 : STATE SET
      // =====================================
      setStateId(String(item.stateId));

      // =====================================
      // STEP 2 : DISTRICT LOAD
      // =====================================
      const districtRes = await fetch(
        `https://api.ainaindia.org/api/City/GetDistrict/${item.stateId}`
      );

      const districtData = await districtRes.json();

      setDistricts(districtData);

      // =====================================
      // STEP 3 : DISTRICT SET
      // =====================================
      setDistrictId(String(item.districtId));

      // =====================================
      // STEP 4 : CITY LOAD
      // =====================================
      const cityRes = await fetch(
        `https://api.ainaindia.org/api/Block/GetCity/${item.districtId}`
      );

      const cityData = await cityRes.json();

      setCities(cityData);

      // =====================================
      // STEP 5 : CITY SET
      // =====================================
      setCityId(String(item.parentId));

      // =====================================
      // EDIT TRUE
      // =====================================
      setIsEdit(true);

    } catch (err) {
      console.log(err);
    }
  };

  // ================= RESET =================
  const resetForm = () => {

    setId(0);

    setStateId("");
    setDistrictId("");
    setCityId("");

    setCode("");
    setShortName("");
    setName("");
    setSrNo("");

    setIsActive(1);

    setDistricts([]);
    setCities([]);

    setIsEdit(false);
  };

  // ================= SUBMIT =================
  const handleSubmit = (e) => {

    e.preventDefault();

    const payload = {

      stateId: stateId ? Number(stateId) : null,

      districtId: districtId
        ? Number(districtId)
        : null,

      parentId: cityId
        ? Number(cityId)
        : null,

      code: code,
      shortName: shortName,
      name: name,

      srNo: srNo
        ? String(srNo)
        : null,

      isActive: Number(isActive),
    };

    const url = isEdit
      ? `https://api.ainaindia.org/api/Block/Update/${id}`
      : `https://api.ainaindia.org/api/Block/Create`;

    fetch(url, {
      method: isEdit ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
      .then(() => {

        resetForm();
        loadData();

      })
      .catch((err) => console.log(err));
  };

  // ================= DELETE =================
  const handleDelete = (id) => {

    if (window.confirm("Are you sure?")) {

      fetch(`https://api.ainaindia.org/api/Block/Delete/${id}`, {
        method: "DELETE",
      })
        .then(() => loadData())
        .catch((err) => console.log(err));
    }
  };

  return (
    <div className="row">

      {/* ================= FORM ================= */}
      <div className="col-lg-5">

        <div className="card">
          <div className="card-body">

            <h4>
              {isEdit ? "Update Block" : "Add Block"}
            </h4>

            <form onSubmit={handleSubmit}>

              <div className="row">

                {/* SR NO */}
                <div className="col-md-6">
                  <div className="form-group">

                    <label>Sr No</label>

                    <input
                      className="form-control"
                      value={srNo}
                      onChange={(e) =>
                        setSrNo(e.target.value)
                      }
                    />

                  </div>
                </div>

                {/* STATE */}
                <div className="col-md-6">
                  <div className="form-group">

                    <label>State</label>

                    <select
                      className="form-control"
                      value={stateId}
                      onChange={handleStateChange}
                    >

                      <option value="">
                        Select State
                      </option>

                      {states.map((item) => (
                        <option
                          key={item.id}
                          value={item.id}
                        >
                          {item.name}
                        </option>
                      ))}

                    </select>

                  </div>
                </div>

                {/* DISTRICT */}
                <div className="col-md-6">
                  <div className="form-group">

                    <label>District</label>

                    <select
                      className="form-control"
                      value={districtId}
                      onChange={handleDistrictChange}
                    >

                      <option value="">
                        Select District
                      </option>

                      {districts.map((item) => (
                        <option
                          key={item.id}
                          value={item.id}
                        >
                          {item.name}
                        </option>
                      ))}

                    </select>

                  </div>
                </div>

                {/* CITY */}
                <div className="col-md-6">
                  <div className="form-group">

                    <label>City</label>

                    <select
                      className="form-control"
                      value={cityId}
                      onChange={handleCityChange}
                    >

                      <option value="">
                        Select City
                      </option>

                      {cities.map((item) => (
                        <option
                          key={item.id}
                          value={item.id}
                        >
                          {item.name}
                        </option>
                      ))}

                    </select>

                  </div>
                </div>

                {/* CODE */}
                <div className="col-md-6">
                  <div className="form-group">

                    <label>Code</label>

                    <input
                      className="form-control"
                      value={code}
                      onChange={(e) =>
                        setCode(e.target.value)
                      }
                    />

                  </div>
                </div>

                {/* SHORT NAME */}
                <div className="col-md-6">
                  <div className="form-group">

                    <label>Short Name</label>

                    <input
                      className="form-control"
                      value={shortName}
                      onChange={(e) =>
                        setShortName(e.target.value)
                      }
                    />

                  </div>
                </div>

                {/* NAME */}
                <div className="col-md-6">
                  <div className="form-group">

                    <label>Name</label>

                    <input
                      className="form-control"
                      value={name}
                      onChange={(e) =>
                        setName(e.target.value)
                      }
                    />

                  </div>
                </div>

                {/* ACTIVE */}
                <div className="col-md-12">
                  <div className="form-group">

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

      </div>

      {/* ================= TABLE ================= */}
      <div className="col-lg-7">

        <div className="card">
          <div className="card-body">

            <table className="table table-bordered">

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

                {data.map((item, index) => (
                  <tr key={item.id}>

                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.code}</td>
                    <td>
                      {item.isActive ? "Yes" : "No"}
                    </td>

                    <td>

                      <button
                        className="btn btn-primary"
                        onClick={() =>
                          handleEdit(item.id)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger mx-2"
                        onClick={() =>
                          handleDelete(item.id)
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        </div>

      </div>

    </div>
  );
}

export default CityList;