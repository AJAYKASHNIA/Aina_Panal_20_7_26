import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import api from "../api";
import { useLocation, useParams } from "react-router-dom";

function MemberRegister() {

  const { id } = useParams();

  const navigate = useNavigate()
  const [states, setStates] = useState([])
  const [districts, setDistricts] = useState([])
  const [cities, setCities] = useState([])
const [showTerms, setShowTerms] = useState(false);
  // MEMBER TYPES
  const [members, setMembers] = useState([])
  const [membersFeeMode, setMembersFeeMode] = useState([])

  const [isTermsAccepted, setIsTermsAccepted] = useState(false);

  // ✅ ADDED: USER DATA STATE (IMPORTANT FIX)
  const [userData, setUserData] = useState(null);
  const [refStatus, setRefStatus] = useState(null);

  const [errors, setErrors] = useState({});


  // ================= validate STATE =================
  const validate = () => {
    let tempErrors = {};

    if (!formData.fullName) tempErrors.fullName = "Name is required";
    if (!formData.fatherName) tempErrors.fatherName = "Father name is required";
    if (!formData.email) tempErrors.email = "Email is required";
    if (!formData.mobile) tempErrors.mobile = "Mobile number is required";
    if (!formData.address) tempErrors.address = "Address is required";
    if (!formData.password) tempErrors.password = "Password is required";
    if (!formData.state) tempErrors.state = "State is required";
    if (!formData.district) tempErrors.district = "District is required";
    if (!formData.city) tempErrors.city = "City is required";
    if (!formData.pincode) tempErrors.pincode = "Pincode is required";
    if (!formData.paymentMode) tempErrors.paymentMode = "Payment is required";
    if (!formData.memberType) tempErrors.memberType = "Member is required";

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };



  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const ref = params.get("ref");


  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    email: '',
    mobile: '',
    address: '',
    pincode: '',
    panNo: '',

    state: '',
    district: '',
    city: '',

    userName: '',
    password: '',
    referralcode: '',
    memberType: '',
    masterId: '',
    paymentMode: '',
    masterFeeid: "",
    masterFee: '',

    photo: null,
    aadhaarFront: null,
    aadhaarBack: null,
    panCard: null,
    trademark: null,
    companyRegistrationCertificate: null,
    gstCertificate: null
  })

  // ================= COMMON CHANGE =================
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files && files.length > 0) {
      const file = files[0];

      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",

      ];

      if (!allowedTypes.includes(file.type)) {
        alert("Only JPG, JPEG, PNG images are allowed!");
        e.target.value = "";
        return;
      }

      setFormData({
        ...formData,
        [name]: file,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };
  // ================= LOAD USER DATA (REFERRAL FIX) =================

  const handleReferralCheck = async (code) => {
    if (!code) return;

    try {
      const res = await api.get(`UserDetails/GetDataIndex?id=${code}`);

      const user = res?.data?.data;

      if (user) {
        setUserData(user);
        setRefStatus("valid");

        setFormData((prev) => ({
          ...prev,
          referralcode: user.code || ""
        }));
      } else {
        setUserData(null);
        setRefStatus("invalid");
      }

    } catch (error) {
      console.log(error);
      setRefStatus("invalid");
    }
  };


  // ================= LOAD MEMBER Mode =================
  const loadMemberFeeMode = async () => {
    try {

      const res = await api.get("DropDown/GetMemberFeeMode");
      //console.log(res.data) ;
      setMembersFeeMode(res.data || []);

    } catch (error) {

      console.log(error);

    }
  };
  // ================= LOAD MEMBER TYPES =================
  const loadMembers = async () => {

    try {

      const res = await api.get("DropDown/GetMemberType");
      setMembers(res.data)

    } catch (error) {

      console.log(error)
    }
  }

  // ================= MEMBER TYPE CHANGE =================
  const handleFeetypeChange = async (e) => {

    const id = e.target.value

    setFormData({
      ...formData,
      memberType: id,
      masterId: id
    })

    if (!id) {
      return
    }

    try {

      const res = await api.get(`DropDown/GetMemberTypefee?id=${id}`)

      console.log(res.data);
      // API se jo fee/name aa raha hai
      setFormData((prev) => ({
        ...prev,
        masterFeeid: res.data[0]?.id || "",
        masterFee: res.data[0]?.name || ""
      }))

    } catch (error) {

      console.log(error)
    }
  }

  // ================= STATE CHANGE =================
  const handleStateChange = async (e) => {

    const stateId = e.target.value

    setFormData({
      ...formData,
      state: stateId,
      district: '',
      city: ''
    })

    setCities([])

    if (!stateId) {

      setDistricts([])
      return
    }

    try {

      const res = await api.get(
        `DropDown/GetDistrict/${stateId}`
      )

      setDistricts(res.data)

    } catch (error) {

      console.log(error)
    }
  }

  // ================= DISTRICT CHANGE =================
  const handleDistrictChange = async (e) => {

    const districtId = e.target.value

    setFormData({
      ...formData,
      district: districtId,
      city: ''
    })

    if (!districtId) {

      setCities([])
      return
    }

    try {

      const res = await api.get(
        `DropDown/GetCity/${districtId}`
      )

      setCities(res.data)

    } catch (error) {

      console.log(error)
    }
  }

  // ================= CITY CHANGE =================
  const handleCityChange = (e) => {

    setFormData({
      ...formData,
      city: e.target.value
    })
  }

  // ================= LOAD STATES =================
  const loadStates = async () => {

    try {

      const res = await api.get(
        "DropDown/GetState"
      )

      setStates(res.data)

    } catch (error) {

      console.log(error)
    }
  }

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const data = new FormData();

      data.append("Name", formData.fullName);
      data.append("FatherName", formData.fatherName);
      data.append("Email", formData.email);
      data.append("MobileNo", formData.mobile);
      data.append("Address", formData.address);
      data.append("Pincode", formData.pincode);
      data.append("UserName", formData.mobile);
      data.append("Password", formData.password);
      data.append("PanNo", formData.panNo);
      data.append("ReferralCode", formData.referralcode);

      data.append("LocationId", formData.city);

      data.append("MemberPaymentModeId", formData.paymentMode);
      data.append("MemberFeeId", formData.masterFeeid);
      data.append("MemberType", formData.memberType);
      data.append("MemberTypeId", formData.masterId);

      data.append("SelfImage", formData.photo);
      data.append("AadharFrantimage", formData.aadhaarFront);
      data.append("AadharBackimage", formData.aadhaarBack);
      data.append("Pancardimage", formData.panCard);
      data.append("Trademarkimage", formData.trademark);
      data.append("CompanyRegistrationCertificateimage", formData.companyRegistrationCertificate);
      data.append("GSTCertificateimage", formData.gstCertificate);
      const response = await api.post("Member/create", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      //console.log(response.data);

      // ✅ SUCCESS CHECK
      if (response.data.success) {
        //alert(response.data.message || "Submitted Successfully");

        navigate("/success", {
          state: {
            message: response.data.message,
          },
        });
      } else {
        alert(response.data.message || "Something went wrong");
      }

    } catch (error) {
      //console.log(error);

      alert(
        error?.response?.data?.message ||
        "Data Not Submitted"
      );
    }
  };

  // ================= USE EFFECT =================
  // ================= FIXED USEEFFECT =================
  useEffect(() => {
    loadStates();
    loadMembers();
    loadMemberFeeMode();
  }, []);

  useEffect(() => {
    if (ref) {
      handleReferralCheck(ref);
    }
  }, [ref]);

  const handleReferralChange = (e) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      referralcode: value
    }));

    handleReferralCheck(value);
  };

const [showQRModal, setShowQRModal] = useState(false);
useEffect(() => {
  if (Number(formData.paymentMode) === 15) {
    setShowQRModal(true);
  } else {
    setShowQRModal(false);
  }
}, [formData.paymentMode]);

  return (
    <div>

      <style>{`
.card-body{
  width: 800px;
  margin: 2% auto;   /* 👈 ye center karega horizontally */
  border-radius: 16px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.12);
  padding: 25px;
}

/* 🔥 OFFICIAL BANNER */
.logo-banner{
  display:flex;
  align-items:center;
   justify-content: center;
  gap:15px;
  padding:14px 18px;
  border-radius:16px;
  background: linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72));
  color:#fff;
  box-shadow:0 8px 20px rgba(0,0,0,0.15);
  margin-bottom:25px;
  position:relative;
  overflow:hidden;
}

/* shine effect */
.logo-banner::after{
  content:"";
  position:absolute;
  top:0;
  left:-70%;
  width:50%;
  height:100%;
  background:rgba(255,255,255,0.2);
  transform:skewX(-25deg);
  animation: shine 3s infinite;
}

@keyframes shine{
  0%{ left:-70%; }
  100%{ left:120%; }
}

/* logo */
.logo-img{
  width:70px;
  height:70px;
  background:#fff;
  border-radius:12px;
  padding:6px;
  object-fit:contain;
  z-index:2;
}

/* text */
.logo-text{
  z-index:2;
}

.logo-text h4{
  margin:0;
  font-size:16px;
  font-weight:800;
  letter-spacing:1px;
}

.logo-text p{
  margin:0;
  font-size:12px;
  opacity:0.9;
}

/* label fix */
label{
  font-size:16px;
  font-weight:bold;
  color:#333;
}

@media (max-width: 768px){

  .card-body{
    width: 95%;          /* full mobile width */
    margin: 15px auto;   /* center */
    padding: 15px;       /* less padding for mobile */
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }

}

 .form-control {
  color: #333 !important;;
}

.form-control option {
  color: #333 !important;;
} 
 

 

.terms-modal-wrapper {
    z-index: 1055;
}


.terms-modal {
    max-width: 650px;
    width: 95%;
}


.terms-content {
    max-height: 450px;
    overflow-y: auto;
    font-size: 14px;
    line-height: 1.6;
    padding: 20px;
}


.section-title {
    color: #0d6efd;
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 8px;
}


.terms-content p {
    text-align: justify;
    margin-bottom: 12px;
    color: #333;
}


.custom-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.5);
    z-index: 1050;
}



/* Mobile Responsive */
@media(max-width:576px){

    .terms-modal {
        width: 94%;
        margin: auto;
    }


    .terms-content {
        max-height: 400px;
        padding: 12px;
        font-size: 13px;
        line-height: 1.5;
    }


    .modal-title {
        font-size: 16px;
    }


    .section-title {
        font-size: 14px;
    }


    .modal-footer button {
        width: 100%;
    }

}
`}</style>

      <div className="col-12 grid-margin stretch-card flex-column">


        <div className="card">


          <div className="card-body">

            <div className="logo-banner">

              <img
                src="/assets/images/AIA_LOGO.png"
                alt="logo"
                className="logo-img"
              />

              <div className="logo-text">
                <h4> ALL INDIA NETWORK ASSOCIATION</h4>

                <p>Create your official member account in seconds.</p>
              </div>

            </div>
            <div className="logo-text">
              <h4>New Registration</h4>
            </div>
            <br />




            <form
              className="forms-sample"
              onSubmit={handleSubmit}
            >

              <div className="row">

                {/* FULL NAME */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Full Name <span className="text-danger">*</span></label>

                    <input
                      type="text"
                      className="form-control"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter Full Name"
                    />
                    {errors.fullName && (
                      <small style={{ color: "red" }}>
                        {errors.fullName}
                      </small>
                    )}
                  </div>
                </div>

                {/* FATHER NAME */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Father's Name <span className="text-danger">*</span></label>

                    <input
                      type="text"
                      className="form-control"
                      name="fatherName"
                      value={formData.fatherName}
                      onChange={handleChange}
                      placeholder="Enter Father Name"
                    />
                    {errors.fatherName && (
                      <small style={{ color: "red" }}>
                        {errors.fatherName}
                      </small>
                    )}
                  </div>
                </div>

                {/* EMAIL */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Email Address <span className="text-danger">*</span></label>

                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange} placeholder="Enter Email Address"
                    />
                    {errors.email && (
                      <small style={{ color: "red" }}>
                        {errors.email}
                      </small>
                    )}

                  </div>
                </div>

                {/* MOBILE */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Mobile Number <span className="text-danger">*</span></label>

                    <input
                      type="text"
                      className="form-control"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange} placeholder="Enter Mobile Number "
                    />

                    {errors.mobile && (
                      <small style={{ color: "red" }}>
                        {errors.mobile}
                      </small>
                    )}
                  </div>
                </div>
                {/* userName */}
                 <div className="col-md-4">
  <div className="form-group">
    <label>PAN Number</label>

    <input
      type="text"
      className="form-control"
      name="panNo"
      value={formData.panNo}
      onChange={(e) => {
        const value = e.target.value.toUpperCase();

        // PAN Format: 5 Letters + 4 Numbers + 1 Letter
        if (/^[A-Z]{0,5}[0-9]{0,4}[A-Z]{0,1}$/.test(value)) {
          handleChange({
            target: {
              name: "panNo",
              value,
            },
          });
        }
      }}
      maxLength={10}
      placeholder="ABCDE1234F"
      style={{ textTransform: "uppercase" }}
    />
  </div>
</div> 
                {/* Password */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Password <span className="text-danger">*</span></label>

                    <input
                      type="text"
                      className="form-control"
                      name="password"
                      value={formData.password}
                      onChange={handleChange} placeholder="Enter Password"
                    />
                    {errors.password && (
                      <small style={{ color: "red" }}>
                        {errors.password}
                      </small>
                    )}
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Address <span className="text-danger">*</span></label>

                    <input
                      type="text"
                      className="form-control"
                      name="address"
                      value={formData.address}
                      onChange={handleChange} placeholder="Enter Full Address"
                    />
                    {errors.address && (
                      <small style={{ color: "red" }}>
                        {errors.address}
                      </small>
                    )}
                  </div>
                </div>

                {/* PINCODE */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Pincode</label>

                    <input
                      type="text"
                      className="form-control"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange} placeholder="Enter Pincode"
                    />
                    {errors.pincode && (
                      <small style={{ color: "red" }}>
                        {errors.pincode}
                      </small>
                    )}
                  </div>
                </div>

                {/* STATE */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>State</label>

                    <select
                      className="form-control"
                      value={formData.state}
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
                    {errors.state && (
                      <small style={{ color: "red" }}>
                        {errors.state}
                      </small>
                    )}
                  </div>
                </div>

                {/* DISTRICT */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>District</label>

                    <select
                      className="form-control"
                      value={formData.district}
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
                    {errors.district && (
                      <small style={{ color: "red" }}>
                        {errors.district}
                      </small>
                    )}
                  </div>
                </div>

                {/* CITY */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>City</label>

                    <select
                      className="form-control"
                      name="city"
                      value={formData.city}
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
                    {errors.city && (
                      <small style={{ color: "red" }}>
                        {errors.city}
                      </small>
                    )}
                  </div>
                </div>


                {/* MEMBER TYPE */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Registration Type</label>

                    <select
                      className="form-control"
                      value={formData.memberType}
                      onChange={handleFeetypeChange}
                    >

                      <option value="">
                        Select Registration Type
                      </option>

                      {members.map((item) => (

                        <option
                          key={item.id}
                          value={item.id}
                        >
                          {item.name}
                        </option>

                      ))}

                    </select>
                    {errors.memberType && (
                      <small style={{ color: "red" }}>
                        {errors.memberType}
                      </small>
                    )}
                  </div>
                </div>

                {/* MASTER FEE */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label> FEE / Donation</label>

                    <input
                      type="text"
                      className="form-control"
                      value={formData.masterFee}
                      readOnly
                    />

                  </div>
                </div>

                {/* MEMBER TYPE */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Payment Mode</label>

                    <select
                      className="form-control"
                      name="paymentMode"
                      value={formData.paymentMode}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          paymentMode: e.target.value
                        })
                      }
                    >

                      <option value="">
                        Select Payment Mode
                      </option>

                      {membersFeeMode.map((item) => (

                        <option
                          key={item.id}
                          value={item.id}
                        >
                          {item.name}
                        </option>

                      ))}

                    </select>
                    {errors.paymentMode && (
                      <small style={{ color: "red" }}>
                        {errors.paymentMode}
                      </small>
                    )}
                  </div>
                </div>


{showQRModal && (
  <div
    className="modal fade show"
    style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">

        <div className="modal-header">
          <h5 className="modal-title">Scan & Pay</h5>

          <button
            type="button"
            className="btn-close"
            onClick={() => setShowQRModal(false)}
          ></button>
        </div>

        <div className="modal-body">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12 text-center">

                <img
                  src="/assets/images/QR.png"
                  alt="QR Code"
                  className="img-fluid"
                  style={{
                    maxWidth: "220px",
                    width: "100%",
                    height: "auto"
                  }}
                />

                <p className="mt-3 text-muted">
                  Scan QR Code for Online Payment
                </p>

              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
)}

                <div className="row">

                  {Number(formData.memberType) === 12 ? (
                    <>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Trademark</label>
                          <input
                            type="file"
                            className="form-control"
                            name="trademark"
                            accept=".jpg,.jpeg,.png"
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Company Registration Certificate</label>
                          <input
                            type="file"
                            className="form-control"
                            name="companyRegistrationCertificate"
                            accept=".jpg,.jpeg,.png"
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="form-group">
                          <label>GST Certificate</label>
                          <input
                            type="file"
                            className="form-control"
                            name="gstCertificate"
                            accept=".jpg,.jpeg,.png"
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Photo Upload</label>
                          <input
                            type="file"
                            className="form-control"
                            name="photo"
                            accept=".jpg,.jpeg,.png"
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Aadhaar Front</label>
                          <input
                            type="file"
                            className="form-control"
                            name="aadhaarFront"
                            accept=".jpg,.jpeg,.png"
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Aadhaar Back</label>
                          <input
                            type="file"
                            className="form-control"
                            name="aadhaarBack"
                            accept=".jpg,.jpeg,.png"
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* PAN Card - Always Show */}

                  <div className="col-md-6">
                    <div className="form-group">
                      <label>PAN Card</label>
                      <input
                        type="file"
                        className="form-control"
                        name="panCard"
                        accept=".jpg,.jpeg,.png"
                        onChange={handleChange}
                      />
                    </div>

                  </div>
                </div>


                {/* Referral Code */}
                <div className="col-md-6">
                  <div className="form-group">

                    <label>Referral Code (Optional)</label>

                    <input
                      type="text"
                      name="referralcode"
                      className="form-control"
                      value={formData.referralcode}
                      onChange={handleReferralChange}
                      disabled={ref ? true : false}
                    />

                    {refStatus === "valid" && userData?.name && (
                      <small className="btn btn-success btn-sm text-white d-flex align-items-center gap-1">
                        <span>✔</span>
                        Referred By: {userData.name}
                      </small>
                    )}

                    {refStatus === "invalid" && (
                      <small className="btn btn-danger btn-sm text-white d-flex align-items-center gap-1">
                        <span>❌</span>
                        Invalid Referral Code
                      </small>
                    )}

                  </div>
                </div>  
               
</div>
               <div className="col-md-6">
  <div className="form-group">

    <div className="form-check mx-4">
      <input
        type="checkbox"
        className="form-check-input"
        id="terms"
        checked={isTermsAccepted}
        onChange={(e) => setIsTermsAccepted(e.target.checked)}
      />

     <label className="form-check-label ms-2" htmlFor="terms">
  I agree to the 
  <a
    href="#"
    onClick={(e) => {
      e.preventDefault();
      setShowTerms(true);
    }}
    className="ms-1"
  >
    Terms & Conditions
  </a>
</label>
    </div>

  </div>
</div>

              

              <button
                type="submit"
                className="btn btn-primary me-2 mt-3"
                disabled={!isTermsAccepted}
              >
                Register Now
              </button>

            </form>
            <div className="text-center fw-bold mt-3">

              Already have an account?  <a href='https://soft.ainaindia.org/'> Login here
              </a>
            </div>
          </div>

        </div>

      </div>
{showTerms && (
  <>
    <div className="modal fade show d-block terms-modal-wrapper" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered terms-modal">
        <div className="modal-content">

          {/* Header */}
          <div className="modal-header">
            <h5 className="modal-title fw-bold">
              Terms & Conditions
            </h5>

            <button
              type="button"
              className="btn-close"
              onClick={() => setShowTerms(false)}
            ></button>
          </div>


          {/* Body */}
          <div className="modal-body terms-content">

            <div className="text-center mb-4">
              <h5 className="fw-bold">
                Terms & Conditions
              </h5>

              <h6 className="text-primary fw-bold">
                ALL INDIA NETWORK ASSOCIATION
              </h6>
            </div>


            <div className="mb-3">
              <h6 className="section-title">
                1. Nature of the Program
              </h6>

              <p>
                Individuals joining this program shall be recognized as
                <strong>
                  {" "}Honorary Patron / Honorary Associates / Corporate Honorary Patron{" "}
                </strong>
                of the organization. This association is purely voluntary and
                intended solely to support the organization’s social,
                charitable, and community welfare activities.
              </p>
            </div>



            <div className="mb-3">
              <h6 className="section-title">
                2. Legal Status (No Shareholding or Voting Rights)
              </h6>

              <p>
                Honorary Patron / Honorary Associates / Corporate Honorary Patron
                does not constitute legal membership, shareholding, or ownership
                under the Companies Act, 2013 or any other applicable law.
              </p>

              <p>
                Honorary Patron / Honorary Associates / Corporate Honorary Patron
                shall have no right to participate in the management of the
                organization, elect the Board of Directors, or vote in any
                Annual General Meeting (AGM), Extraordinary General Meeting (EGM),
                or any other statutory meeting.
              </p>
            </div>



            <div className="mb-3">
              <h6 className="section-title">
                3. FEE / Donation Amount 
              </h6>

              <p>
                The fee/donation amount shall be treated as a voluntary,
                non-refundable contribution. The amount received will be utilized
                exclusively for the organization’s social, charitable,
                educational, and public welfare activities in accordance with
                its objectives and applicable laws.
              </p>
            </div>



            <div className="mb-3">
              <h6 className="section-title">
                4. Validity and Renewal
              </h6>

              <p>
                 Donations and fees for honorary patron,
                
              Honorary Associate and corporate honorary petron positions are valid for 365 days from the payment date. Upon expiration, you must pay the prescribed annual contribution to maintain active status and keep your benefits.
              </p>

              <p>
                 Failure to renew within the stipulated period shall automatically terminate all honorary petron, honorary associates, and corporate honorary petron privileges and benefits
              </p>
            </div>



            <div className="mb-3">
              <h6 className="section-title">
                5. Code of Conduct
              </h6>

              <p>
                Honorary Patron / Honorary Associates / Corporate Honorary Patron
                shall not use the organization’s name, logo, identity, or goodwill
                for any commercial, political, personal, or unauthorized purpose.
              </p>

              <p>
                Any act that is detrimental to the reputation, objectives, or
                interests of the organization, or any violation of these Terms &
                Conditions, may result in immediate termination of the Honorary
                Patron / Honorary Associates / Corporate Honorary Patron without
                prior notice, at the sole discretion of the organization’s
                governing authority.
              </p>
            </div>


          </div>


          {/* Footer */}
          <div className="modal-footer">
            <button
              className="btn btn-secondary"
              onClick={() => setShowTerms(false)}
            >
              Close
            </button>
          </div>


        </div>
      </div>
    </div>


    {/* Background Overlay */}
    <div
      className="custom-backdrop"
      onClick={() => setShowTerms(false)}
    ></div>

  </>
)}
    </div>
  )
}

export default MemberRegister