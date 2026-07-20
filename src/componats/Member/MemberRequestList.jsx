import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"
import api from '../../api';
function MemberRequestList() {
  // ================= STATES =================
  const [data, setData] = useState([]);
  const navigate = useNavigate()

  const [selectedIds, setSelectedIds] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  // ================= LOAD =================

  // ================= SEARCH & PAGINATION =================
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  // ================= SEARCH FILTER =================
  const filteredData = data.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.fatherName?.toLowerCase().includes(search.toLowerCase()) ||
    item.email?.toLowerCase().includes(search.toLowerCase()) ||
    item.mobileNo?.toLowerCase().includes(search.toLowerCase()) ||
    item.address?.toLowerCase().includes(search.toLowerCase())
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

  const handleEdit = (id) => {
    navigate(`/update-member/${id}`)
  }

  const loadData = async () => {
    try {

      const res = await api.get("Member/Index?status=16");

      setData(res.data?.data || []);

    } catch (error) {

      console.log(error);

    }
  };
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
  useEffect(() => {
    loadData();
  }, []);
  return (
    <div>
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
     

 
`}</style>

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
            <div className="table-responsive">
              <div className='mb-3 d-flex gap-2'>
                <button className='btn btn-primary' onClick={() => confirmMembers(17)}>
                  Confirm
                </button>

                <button className='btn btn-danger' onClick={() => confirmMembers(18)}>
                  Reject
                </button>
              </div>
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
              <table className="table   table-bordered table-hover">
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>#</th>
                    <th>Status</th>
                    <th>Name</th>
                    <th>Father’s Name</th>
                    <th>Email Id</th>
                    <th>Mobile No</th>
                    <th>Address</th>

                    <th>Actions</th>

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
                      <td><label class="badge badge-warning">{item.requestStatus}</label></td>

                      <td>{item.name}</td>
                      <td>{item.fatherName}</td>
                      <td>{item.email}</td>
                      <td>{item.mobileNo}</td>
                      <td>{item.address}</td>



                      <td>
                        {/* VIEW DOCS BUTTON */}
                        <button
                          className="btn btn-secondary btn-sm mx-2"
                          onClick={() => {
                            setSelectedItem(item);
                            setShowModal(true);
                          }}
                        >
                          <i class="fa fa-eye"></i>
                        </button>

                        <button className="btn btn-primary btn-sm" onClick={() => handleEdit(item.id)}>
                          <i class="fa fa-edit"></i>
                        </button>

                        <button className="btn btn-danger btn-sm mx-2" onClick={() => handleDelete(item.id)}>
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
                  {/* DESIGNATION */}
                  <div className="col-md-6">
                    <p><b>Designation Name</b></p>
                    <div>{selectedItem.designationName}</div>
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
    </div>
  )
}

export default MemberRequestList