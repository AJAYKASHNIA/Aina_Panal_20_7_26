import React, {   useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api";
 

function UserProfile() {
 const { id } = useParams();
   
const [user, setUser] = useState([]);
const [selectedImage, setSelectedImage] = useState(null);
const [showModal, setShowModal] = useState(false);
const [loading, setLoading] = useState(true);
const handleImageClick = (img) => {
  setSelectedImage(img);
  setShowModal(true);
};

  
useEffect(() => {
  loadUser();
}, []);


 const loadUser = async () => {

  if (!id) {
    setUser(null);
    setLoading(false);
    return;
  }

  try {
    const res = await api.get(`UserDetails/ViewDetail?id=${id}`);

    console.log("API Response:", res.data);

    if (
      res.data.success &&
      res.data.data &&
      res.data.data.length > 0
    ) {
      setUser(res.data.data[0]); // First object
    } else {
      setUser(null);
    }

  } catch (err) {
    console.error(err);
    setUser(null);
  } finally {
    setLoading(false);
  }
};
  return (
    <>
      <style>{`  .doc-img {
  width: 100%;
  max-width: 100%;
  height: 300px;

  display: block;
  margin: 0 auto;

  object-fit: contain;
  object-position: center;

  background: #f5f5f5;
}


 .avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  background: #f5f5f5;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}


`}</style>
      <div className="container py-4">

        {/* TOP CARD */}
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

          {/* HEADER */}
          <div className="bg-gradient bg-primary text-white p-4 d-flex align-items-center justify-content-between">
            <div>
              <h3 className="mb-0">Member Profile</h3>
              <small> </small>
            </div>


          </div>

          <div className="card-body" style={{ textTransform: "uppercase" }}>

            <div className="row g-4">

              {/* LEFT PROFILE BOX */}
              <div className="col-md-3">

                <div className="text-center p-3 border rounded-4 shadow-sm h-100">

                  <div
                    className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto shadow overflow-hidden"
                    style={{
                      width: "100px",
                      height: "100px"
                    }}
                  >
                    {user?.selfPath ? (
       <div className="avatar">
  <img src={user.selfPath} alt="User" />
</div>
                    ) : (
                      user?.name?.charAt(0).toUpperCase()
                    )}
                  </div>

                  <h5 className="mt-3 mb-0">{user?.name}</h5>
                  <small className="text-muted">{user?.code}</small>

                  <hr />

                  <div className="text-start small">
                    <p className="mb-1"><b>Role:</b> {user?.designationName}</p>
                    <p className="mb-1"><b>Status:</b> {user?.requestStatus}</p>
                  </div>

                </div>
              </div>

              {/* RIGHT CONTENT */}
              <div className="col-md-9">

                {/* BASIC */}
                <div className="mb-4 p-3 border rounded-4 shadow-sm hover-shadow">
                  <h5 className="text-primary mb-3">Basic Details</h5>

                  <div className="row">
                    <div className="col-md-6 mb-2">👤 <b>Name:</b> {user?.name}</div>
                    <div className="col-md-6 mb-2">🆔 <b>Member ID:</b> {user?.code}</div>
                    <div className="col-md-6 mb-2">👨 <b>Father's Name:</b> {user?.fatherName}</div>
                    <div className="col-md-6 mb-2">📌 <b>Status:</b> {user?.requestStatus}</div>
                  </div>
                </div>

                {/* CONTACT */}
                <div className="mb-4 p-3 border rounded-4 shadow-sm hover-shadow">
                  <h5 className="text-primary mb-3">Contact Details</h5>

                  <div className="row">
                    <div className="col-md-6 mb-2">📧 <b>Email:</b> {user?.email}</div>
                    <div className="col-md-6 mb-2">📱 <b>Mobile:</b> {user?.mobileNo}</div>
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="mb-4 p-3 border rounded-4 shadow-sm hover-shadow">
                  <h5 className="text-primary mb-3">Address Details</h5>

                  <div className="row">
                    <div className="col-md-12 mb-2">🏠 <b>Address:</b> {user?.address}</div>
                    <div className="col-md-6 mb-2">🏠 <b>Pin Code:</b> {user?.pincode}</div>
                    <div className="col-md-6 mb-2">🏙️ <b>City:</b> {user?.cityName}</div>
                    <div className="col-md-6 mb-2">🏙️ <b>District :</b> {user?.districtName}</div>
                    <div className="col-md-6 mb-2">🏙️ <b>State:</b> {user?.stateName}</div>
                  </div>
                </div>

                {/* DOCUMENTS */}
                <div className="p-3 border rounded-4 shadow-sm hover-shadow">
                  <h5 className="text-primary mb-3">Document Details</h5>

                  <div className="row g-3">

                    <div className="col-md-6 text-center">
                      <img
                        src={user?.selfPath}
                        className="img-fluid rounded shadow-sm doc-img"
                        alt="Self" onClick={() => handleImageClick(user?.selfPath)}
                      />
                      <hr />
                      <small>Self Photo</small>
                    </div>

                    <div className="col-md-6 text-center">
                      <img
                        src={user?.aadharFrantPath}
                        className="img-fluid rounded shadow-sm doc-img"
                        alt="Aadhar Front" onClick={() => handleImageClick(user?.aadharFrantPath)}
                      />
                      <hr />
                      <small>Aadhar Front</small>
                    </div>

                    <div className="col-md-6 text-center">
                      <img
                        src={user?.aadharBackPath}
                        className="img-fluid rounded shadow-sm doc-img"
                        alt="Aadhar Back" onClick={() => handleImageClick(user?.aadharBackPath)}
                      />
                      <hr />
                      <small>Aadhar Back</small>
                    </div>

                    <div className="col-md-6 text-center">
                      <img
                        src={user?.pancardPath}
                        className="img-fluid rounded shadow-sm doc-img"
                        alt="PAN" onClick={() => handleImageClick(user?.pancardPath)}
                      />
                      <hr />
                      <small>PAN Card</small>
                    </div>

                  </div>


                </div>
{showModal && (
  <div className="modal show fade d-block" tabIndex="-1">
    <div className="modal-dialog modal-dialog-centered modal-lg">
      <div className="modal-content">

        <div className="modal-header">
          <h5 className="modal-title">Image Preview</h5>
          <button
            type="button"
            className="btn-close"
            onClick={() => setShowModal(false)}
          ></button>
        </div>

        <div className="modal-body text-center">
          <img
            src={selectedImage}
            alt="Preview"
            style={{
              width: "100%",
              maxHeight: "80vh",
              objectFit: "contain"
            }}
          />
        </div>

      </div>
    </div>
  </div>
)}
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}

export default UserProfile;