import React, { useEffect, useState } from 'react'
import api from "../../api";
import { useNavigate } from "react-router-dom"
function ConfirmMemberList() {
  // ================= STATES =================
  const [data, setData] = useState([]);
  const navigate = useNavigate()
  const [selectedIds, setSelectedIds] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showDesignationModal, setShowDesignationModal] = useState(false);
  const [designations, setDesignations] = useState([]);
  const [locationsdata, setlocations] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  // ================= Filter Drop-Down LOAD =================
  const [stateId, setStateId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [cityId, setCityId] = useState("");
  const [memberTypeid, setMemberTypeid] = useState("");
  const [levelTypeId, setLevelTypeId] = useState("");
  const [states, setState] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [cities, setCities] = useState([]);
  const [members, setMembers] = useState([])
  const [levels, setLevels] = useState([])
  // =================End Filter Drop-Down LOAD =================


  // ================= SEARCH & PAGINATION =================
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  // ================= SEARCH FILTER =================
  const filteredData = data.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.fatherName?.toLowerCase().includes(search.toLowerCase()) ||
    item.code?.toLowerCase().includes(search.toLowerCase()) ||
    item.mobileNo?.toLowerCase().includes(search.toLowerCase()) ||
    item.email?.toLowerCase().includes(search.toLowerCase())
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

  const handleCheckbox = (id, checked) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    }
  };

  const confirmMembers = async (status) => {

    const data = {
      ids: selectedIds,
      status: status
    };

    try {

      const response = await api.put(
        "Member/ConfirmMember",
        data
      );

      // Success Message
      alert(response.data.message);

      // Page Refresh
      if (
        response.data.message === "Members Confirmed Successfully" ||
        response.data.message === "Members Rejected Successfully"
      ) {
        window.location.reload();
      }

    } catch (error) {

      console.log(error.response);

    }
  };


  const confirmMembershow = async (id, status) => {
    const data = {
      ids: [id],
      status: status
    };

    //console.log(data);


    try {

      const response = await api.put(
        "Member/MemberShow",
        data
      );

      // Success Message
      //alert(response.data.message);

      // Page Refresh
      if (
        response.data.message === "Members Show Successfully" ||
        response.data.message === "Members Hide Successfully"
      ) {
        window.location.reload();
      }

    } catch (error) {

      console.log(error.response);

    }
  };



  // ================= LOAD =================
  const loadData = async () => {
    try {
      const params = {
        status: 17
      };

      if (stateId) params.stateId = stateId;
      if (districtId) params.districtId = districtId;
      if (cityId) params.cityId = cityId;
      if (memberTypeid) params.memberTypeid = memberTypeid;
      if (levelTypeId) params.levelTypeId = levelTypeId;

      const res = await api.get("Member/Index", { params });

      setData(res.data?.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (id) => {
    navigate(`/update-member/${id}`)

  }
  const handleView = (id) => {
    navigate(`/user-profile/${id}`)
  }
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `https://api.ainaindia.org/api/Member/Delete/${id}`,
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

  // ================= FileType TYPE =================

  const fetchLevelss = async () => {
    const res = await api.get("DropDown/GetMastertype?id=1");

    if (res.data) {

      setLevels(res.data);

    }
  };
  const fetchDesignations = async () => {
    const res = await api.get("DropDown/GetMastertype?id=3");

    if (res.data) {
      setDesignations(res.data);
    }
  };

  const fetchlocations = async () => {
    const res = await api.get("DropDown/GetMastertype?id=1");

    if (res.data) {
      setlocations(res.data);
    }
  };

  // ================= COMMON CHANGE =================

  const [formData, setFormData] = useState({

    designationId: '',
    locationId: ''

  })


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    if (e.target.name === "memberTypeid") {
      setMemberTypeid(e.target.value);
    }
  };


  const handleUpdate = async () => {
    try {
      const payload = {
        id: selectedUserId, // 👈 from list button
        designationId: Number(formData.designationId),
        locationId: Number(formData.locationId)
      };

      const res = await api.put(
        `Member/UpdateStatusForMember?id=${selectedUserId}`,
        payload
      );

      if (res.data?.success) {
        alert("Updated Successfully");
        setShowDesignationModal(false);
      }

    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  const openModal = (id, item) => {
    setSelectedUserId(id);   // 👈 user id set

    setFormData({
      designationId: item.designationId || "",
      locationId: item.locationId || ""
    });

    setShowDesignationModal(true);
  };

  // ================= LOAD State =================
  const loadStateddl = async () => {
    try {
      const res = await api.get("DropDown/GetState");
      setState(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadStateddl();
  }, []);

  const handleStateChange = (e) => {
    const id = e.target.value;
    setStateId(id);

    if (id) {
      loadDistricts(id);
    }
  };
  // =================end LOAD State =================
  const handleFilter = (e) => {
    e.preventDefault();
    loadData();
  };


  // ================= LOAD MEMBER TYPES =================
  const loadMembers = async () => {

    try {

      const res = await api.get("DropDown/GetMastertype?id=3");
      setMembers(res.data)

    } catch (error) {

      console.log(error)
    }
  }
  // ================= LOAD DISTRICTS =================
  const loadDistricts = async (stateId) => {
    try {
      const res = await api.get(`DropDown/GetDistrict/${stateId}`);
      setDistricts(res.data);

      setDistrictId("");
      setCityId("");
      setCities([]);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDistrictChange = (e) => {
    const id = e.target.value;
    setDistrictId(id);

    if (id) {
      loadCities(id);
    }
  };

  const loadCities = async (districtId) => {
    try {
      const res = await api.get(`DropDown/GetCity/${districtId}`);
      setCities(res.data);

      setCityId("");
    } catch (err) {
      console.log(err);
    }
  };
  // =================End LOAD DISTRICTS =================
  useEffect(() => {
    loadData();
    fetchDesignations();
    fetchlocations();
    loadStateddl();
    loadMembers();
    fetchLevelss();
  }, []);

   const printReceipt = async (id) => {
  try {
    const response = await api.get(
      `PaymentDetails/PaymentRecipt?id=${id}`,
      {
        responseType: "blob"
      }
    );

    const file = new Blob(
      [response.data],
      { type: "application/pdf" }
    );

    const fileURL = window.URL.createObjectURL(file);

    window.open(fileURL, "_blank");

  } catch (error) {
    console.log(error);
  }
};


  return (
    <div className="col-lg-12">
      <style>{`
    .doc-box {
  width: 100%;
  height: 200px;
  position: relative;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: #f8f8f8;
}

.doc-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.img-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(0,0,0,0.4);  /* dark layer */
  color: #fff;
  font-weight: bold;
  font-size: 16px;
} 
    .form-control {
  color: #333 !important;;
}

.form-control option {
  color: #333 !important;;
} 
 
 
`}</style>

      <div className="card">

        <div className="card-body">

          <h4
            className="card-title text-white p-3 rounded"
            style={{
              background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))"
            }}
          >
            Member Confirm List
          </h4>

          <form onSubmit={handleFilter}>
            <div className="row">

              <div className="col-md-3">
                <label>State</label>
                <select
                  className="form-control"
                  value={stateId}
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

              <div className="col-md-3">
                <label>District</label>
                <select
                  className="form-control"
                  value={districtId}
                  onChange={handleDistrictChange}
                >
                  <option value="">Select District</option>

                  {districts.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <label>City</label>
                <select
                  className="form-control"
                  value={cityId}
                  onChange={(e) => setCityId(e.target.value)}
                >
                  <option value="">Select City</option>

                  {cities.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* MEMBER TYPE */}
              <div className="col-md-3">


                <label>Member</label>

                <select
                  name="memberTypeid"
                  className="form-control"
                  value={memberTypeid}
                  onChange={(e) => setMemberTypeid(e.target.value)}
                >
                  <option value="">Select Member Type</option>

                  {members.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>


              </div> 
               {/* Level's  */}
              <div className="col-md-3">


                <label>Level's</label>

                <select
                  name="levelTypeId"
                  className="form-control"
                  value={levelTypeId}
                  onChange={(e) => setLevelTypeId(e.target.value)}
                >
                  <option value="">Select Level</option>

                  {levels.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>


              </div>



            </div>

            <button type="submit" className="btn btn-primary mt-3">
              Search
            </button>
          </form>
          <hr />
          <br />
          <br />
          {/* BUTTON */}

          <div className='mb-3 d-flex gap-2'>

            <button className="btn btn-danger" onClick={() => confirmMembers(18)}>
              Reject
            </button>


          </div>
        </div>
        {/* ✅ ONLY ONE WRAPPER */}
        <div
          style={{
            overflowX: "auto",
            width: "100%"
          }}
        >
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
            <table className="table table-bordered table-hover"  >

              <thead>
                <tr>
                  <th>Sr.No.</th>
                  <th>#</th>
                  <th>Member ID</th>
                  <th>Name</th>
                  <th>Father’s Name</th>
                  <th>Email Id</th>
                  <th>Mobile No</th>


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

                      <td>
                        <input
                          type="checkbox"
                          onChange={(e) =>
                            handleCheckbox(item.id, e.target.checked)
                          }
                        />
                      </td>

                      <td>

                        {item.code}

                      </td>

                      <td>{item.name}</td>
                      <td>{item.fatherName}</td>
                      <td>{item.email}</td>
                      <td>{item.mobileNo}</td>

                     <td>

  {/* Show / Hide User */}
  {item.status === 1 ? (
    <button
      className="btn btn-success btn-sm mx-1 my-1"
      onClick={() => confirmMembershow(item.id, 0)}
      title="Show User"
    >
      <i className="fa fa-eye"></i>
    </button>
  ) : (
    <button
      className="btn btn-warning btn-sm mx-1 my-1"
      onClick={() => confirmMembershow(item.id, 1)}
      title="Hide User"
    >
      <i className="fa fa-eye-slash"></i>
    </button>
  )}

  {/* Payment Fee Receipt */}
  {!!item.receiptNo && (
    <button
      className="btn btn-secondary btn-sm mx-1 my-1"
      onClick={() => printReceipt(item.id)}
      title="Print Fee Receipt"
    >
      <i className="fa fa-file-pdf-o"></i>
    </button>
  )}

  {/* User Documents */}
  <button
    className="btn btn-secondary btn-sm mx-1 my-1"
    onClick={() => {
      setSelectedItem(item);
      setShowModal(true);
    }}
    title="View Documents"
  >
    <i className="fa fa-folder-open"></i>
  </button>

  <br />

  {/* View User Details */}
  <button
    className="btn btn-primary btn-sm mx-1 my-1"
    onClick={() => handleView(item.id)}
    title="View Details"
  >
    <i className="fa fa-user"></i>
  </button>

  {/* Edit User */}
  <button
    className="btn btn-info btn-sm mx-1 my-1"
    onClick={() => handleEdit(item.id)}
    title="Edit User"
  >
    <i className="fa fa-pencil"></i>
  </button>

  {/* Delete User */}
  <button
    className="btn btn-danger btn-sm mx-1 my-1"
    onClick={() => handleDelete(item.id)}
    title="Delete User"
  >
    <i className="fa fa-trash"></i>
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
      {/* ================= MODAL ================= */}

      {showModal && selectedItem && (
        <div
          className="modal d-block"
          style={{ background: "rgba(0,0,0,0.6)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">

              {/* HEADER */}
              <div className="modal-header">
                <h5 className="modal-title">Member Documents</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              {/* BODY */}
              <div className="modal-body">
                <div className="row g-3">

                  {/* UserName */}
                  <div className="col-md-3">
                    <p><b>UserName</b></p>
                    <div>{selectedItem.userName}</div>
                  </div>
                  {/* Password */}
                  <div className="col-md-3">
                    <p><b>Password</b></p>
                    <div>{selectedItem.password}</div>
                  </div>  
                  <div className="col-md-3">
                    <p><b>Pan Number</b></p>
                    <div>{selectedItem.panNo}</div>
                  </div>
                  {/* DESIGNATION */}
                  <div className="col-md-3">
                    <p><b>Designation Name</b></p>
                    <div>{selectedItem.designationName}</div>

                       <button
      type="button"
      className="btn btn-sm btn-primary"
      onClick={() => openModal(selectedItem.id, selectedItem)}
    >
      Change Designation
    </button>
                  </div>
                  <hr />
                  <div className="row">

                    {selectedItem?.memberTypeId === 12 ? (
                      <>
                        {/* Trademark */}
                        <div className="col-md-3">
                          <p><b>Trademark</b></p>
                          <div className="doc-box">
                            <img src={selectedItem.trademarkpath} alt="" />
                          </div>
                        </div>

                        {/* Company Registration Certificate */}
                        <div className="col-md-3">
                          <p><b>Company Registration Certificate</b></p>
                          <div className="doc-box">
                            <img src={selectedItem.companyRegistrationCertificatepath} alt="" />
                          </div>
                        </div>

                        {/* GST Certificate */}
                        <div className="col-md-3">
                          <p><b>GST Certificate</b></p>
                          <div className="doc-box">
                            <img src={selectedItem.gstCertificatepath} alt="" />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Photo */}
                        <div className="col-md-3">
                          <p><b>Photo</b></p>
                          <div className="doc-box">
                            <img src={selectedItem.selfPath} alt="" />
                          </div>
                        </div>

                        {/* Aadhaar Front */}
                        <div className="col-md-3">
                          <p><b>Aadhaar Front</b></p>
                          <div className="doc-box">
                            <img src={selectedItem.aadharFrantPath} alt="" />
                          </div>
                        </div>

                        {/* Aadhaar Back */}
                        <div className="col-md-3">
                          <p><b>Aadhaar Back</b></p>
                          <div className="doc-box">
                            <img src={selectedItem.aadharBackPath} alt="" />
                          </div>
                        </div>
                      </>
                    )}

                    {/* PAN Card - Dono me show hoga */}
                    <div className="col-md-3">
                      <p><b>PAN Card</b></p>
                      <div className="doc-box">
                        <img src={selectedItem.pancardPath} alt="" />
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ================= DesignationModal ================= */}
      {showDesignationModal && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,0.6)" }}>
          <div className="modal-dialog">
            <div className="modal-content">

              {/* HEADER */}
              <div className="modal-header">
                <h5 className="modal-title">Change Designation</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowDesignationModal(false)}
                ></button>
              </div>

              {/* BODY */}
              <div className="modal-body">

                {/* LOCATION */}
                <div className="mb-3">
                  <label className="form-label">Select Level's</label>

                  <select
                    name="locationId"
                    className="form-control"
                    value={formData.locationId}
                    onChange={handleChange}
                  >
                    <option value="">Select Level's</option>

                    {locationsdata?.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DESIGNATION */}
                <div className="mb-3">
                  <label className="form-label">Designation Name</label>

                  <select
                    name="designationId"
                    className="form-control"
                    value={formData.designationId}
                    onChange={handleChange}
                  >
                    <option value="">Select Designation</option>

                    {designations?.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* FOOTER */}
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDesignationModal(false)}
                >
                  Close
                </button>

                <button
                  className="btn btn-success"
                  onClick={handleUpdate}
                >
                  Save
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div >

  )
}

export default ConfirmMemberList