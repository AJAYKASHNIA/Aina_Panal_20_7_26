import React, { useEffect, useState } from 'react'
import api from '../../api';

function CorporateRejectList() {
  // ================= STATES =================
  const [data, setData] = useState([]);
  // ================= LOAD =================

  const [selectedIds, setSelectedIds] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  // ================= LOAD =================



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

  // ================= LOAD =================






  const loadData = async () => {
    try {

      const res = await api.get("Member/Index?status=18");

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
     

 
`}</style><div className="col-lg-12 grid-margin stretch-card">
        <div className="card">
          <div className="card-body">
            <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
              style={{
                background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
            >
              Corporate MemberReject List
            </h4>

            <p className="card-description">   <code> </code>
            </p>
            <div className="table-responsive">

              <div className='mb-3 d-flex gap-2'>
                <button className='btn btn-primary' onClick={() => confirmMembers(17)}>
                  Confirm
                </button>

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

                  {data.map((item, index) => (
                    <tr key={item.id}>

                      <td>{index + 1}</td>
                      <td>
                        <input
                          type="checkbox"
                          onChange={(e) =>
                            handleCheckbox(item.id, e.target.checked)
                          }
                        />
                      </td>
                      <td><label className="badge badge-danger">{item.requestStatus}</label></td>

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
                  ))}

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
                  {/* PHOTO */}
                  <div className="col-md-3">
                    <p><b>Photo</b></p>
                    <div className="doc-box">
                      <img src={selectedItem.selfPath} alt="" />
                    </div>
                  </div>

                  {/* AADHAAR FRONT */}
                  <div className="col-md-3">
                    <p><b>Aadhaar Front</b></p>
                    <div className="doc-box">
                      <img src={selectedItem.aadharFrantPath} alt="" />
                    </div>
                  </div>

                  {/* AADHAAR BACK */}
                  <div className="col-md-3">
                    <p><b>Aadhaar Back</b></p>
                    <div className="doc-box">
                      <img src={selectedItem.aadharBackPath} alt="" />
                    </div>
                  </div>

                  {/* PAN CARD */}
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
      )}
    </div>
  )
}

export default CorporateRejectList