 import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import api from "../api";
import { useLocation, useParams } from "react-router-dom";

function CorporateRegister() {

  const { id } = useParams();

  const navigate = useNavigate()
  const [states, setStates] = useState([])
  const [districts, setDistricts] = useState([])
  const [cities, setCities] = useState([])

  // MEMBER TYPES
  const [members, setMembers] = useState([])
  const [membersFeeMode, setMembersFeeMode] = useState([])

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
    panCard: null
  })

  // ================= COMMON CHANGE =================
  const handleChange = (e) => {

    const { name, value, files } = e.target

    if (files) {

      setFormData({
        ...formData,
        [name]: files[0]
      })

    } else {

      setFormData({
        ...formData,
        [name]: value
      })
    }
  }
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

      const res = await api.get("Member/GetMemberFeeMode");
      //console.log(res.data) ;
      setMembersFeeMode(res.data || []);

    } catch (error) {

      console.log(error);

    }
  };
  // ================= LOAD MEMBER TYPES =================
  const loadMembers = async () => {

    try {

      const res = await api.get("Member/GetMemberType");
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

      const res = await api.get(`Member/GetMemberTypefee?id=${id}`)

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
        `https://api.ainaindia.org/api/City/GetDistrict/${stateId}`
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
        `Block/GetCity/${districtId}`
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
        "District/GetState"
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

    const response = await api.post("Member/create", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log(response.data);

    // ✅ SUCCESS CHECK
    if (response.data.success) {
      alert(response.data.message || "Submitted Successfully");

      navigate("/success", {
        state: {
          message: response.data.message,
        },
      });
    } else {
      alert(response.data.message || "Something went wrong");
    }

  } catch (error) {
    console.log(error);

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
              <h4>Corporate Member Register</h4>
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

                  </div>
                </div>



                {/* PHOTO */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Company Registration Certificate Upload</label>

                    <input
                      type="file"
                      className="form-control"
                      name="CompanyRegistrationCertificateimage"
                      onChange={handleChange}
                    />

                  </div>
                </div>

                {/* AADHAAR FRONT */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Aadhaar Front</label>

                    <input
                      type="file"
                      className="form-control"
                      name="aadhaarFront"
                      onChange={handleChange}
                    />

                  </div>
                </div>

                {/* AADHAAR BACK */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Aadhaar Back</label>

                    <input
                      type="file"
                      className="form-control"
                      name="aadhaarBack"
                      onChange={handleChange}
                    />

                  </div>
                </div>

                {/* PAN CARD */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>PAN Card</label>

                    <input
                      type="file"
                      className="form-control"
                      name="panCard"
                      onChange={handleChange}
                    />

                  </div>
                </div>


                {/* MEMBER TYPE */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Member</label>

                    <select
                      className="form-control"
                      value={formData.memberType}
                      onChange={handleFeetypeChange}
                    >

                      <option value="">
                        Select Member Type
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

                  </div>
                </div>

                {/* MASTER FEE */}
                <div className="col-md-4">
                  <div className="form-group">

                    <label>Member fee / Donation</label>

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

                  </div>
                </div>

                {
                  Number(formData.paymentMode) === 15 && (

                    <div className="col-md-4 mt-4">

                      <div
                        className="card shadow-sm"
                        style={{
                          borderRadius: "12px"
                        }}
                      >

                        <div className="card-body text-center">

                          <h5 className="mb-3">
                            Scan & Pay
                          </h5>

                          <img
                            src="/images/qrcode.png"
                            alt="QR Code"
                            style={{
                              width: "220px",
                              height: "220px",
                              objectFit: "contain"
                            }}
                          />

                          <p className="mt-3 text-muted">
                            Scan QR Code for Online Payment
                          </p>

                        </div>

                      </div>

                    </div>

                  )
                }
                <div className="col-md-4">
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

              <button
                type="submit"
                className="btn btn-primary me-2 mt-3"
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

    </div>
  )
}

export default CorporateRegister