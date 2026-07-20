import React, { useEffect, useState } from "react"
import axios from "axios"
import { useParams } from "react-router-dom"
import { useNavigate } from "react-router-dom"
function UpdateMemberdetails() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [errors, setErrors] = useState({});


  // ================= validate STATE =================
  const validate = () => {
    let tempErrors = {};

    if (!formData.fullName) tempErrors.fullName = "Name is required";
    if (!formData.fatherName) tempErrors.fatherName = "Father name is required";
    if (!formData.email) tempErrors.email = "Email is required";
    if (!formData.mobile) tempErrors.mobile = "Mobile number is required";
    if (!formData.address) tempErrors.address = "Address is required";

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };
  // ================= FORM STATE =================
  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    email: "",
    mobile: "",
    address: "",
    panNo: "",
    pincode: "",
    state: "",
    district: "",
    city: "",
    photo: null,
    aadhaarFront: null,
    aadhaarBack: null,
    panCard: null
  })

  const [states, setStates] = useState([])
  const [districts, setDistricts] = useState([])
  const [cities, setCities] = useState([])

  // ================= LOAD STATES =================
  const loadStates = async () => {
    const res = await axios.get("https://api.ainaindia.org/api/District/GetState")
    setStates(res.data.data || res.data || [])
  }

  // ================= LOAD DISTRICTS =================
  const loadDistricts = async (stateId) => {
    if (!stateId) return
    const res = await axios.get(`https://api.ainaindia.org/api/City/GetDistrict/${stateId}`)
    setDistricts(res.data.data || res.data || [])
  }

  // ================= LOAD CITIES =================
  const loadCities = async (districtId) => {
    if (!districtId) return
    const res = await axios.get(`https://api.ainaindia.org/api/Block/GetCity/${districtId}`)
    setCities(res.data.data || res.data || [])
  }

  // ================= LOAD MEMBER =================
  const loadMember = async () => {
    try {
      const res = await axios.get(
        `https://api.ainaindia.org/api/Member/GetById/${id}`
      )

      const member = res.data.data

      // load dropdowns first
      await loadDistricts(member.stateId)
      await loadCities(member.districtId)

      // set form data
      setFormData({
        fullName: member.name || "",
        fatherName: member.fatherName || "",
        email: member.email || "",
        mobile: member.mobileNo || "",
        address: member.address || "",
        panNo: member.panNo || "",
        pincode: member.pincode || "",
        state: String(member.stateId || ""),
        district: String(member.districtId || ""),
        city: String(member.locationId || ""),
        memberTypeId: String(member.memberTypeId || ""),
        photo: null,
        aadharFrantimage: null,
        aadharBackPath: null,
        pancardimage: null,
        selfPath: member.selfPath || "",
        aadharFrantPath: member.aadharFrantPath || "",
        aadharBackPath: member.aadharBackPath || "",
        pancardPath: member.pancardPath || "",
        gstCertificatepath: member.gstCertificatepath || "",
        companyRegistrationCertificatepath: member.companyRegistrationCertificatepath || "",
        trademarkpath: member.trademarkpath || "",
      })

    } catch (err) {
      console.log(err)
    }
  }

  // ================= INIT =================
  useEffect(() => {
    loadStates()
    if (id) loadMember()
  }, [id])

  // ================= HANDLERS =================
  const handleChange = (e) => {
    const { name, value, files } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }))
  }

  const handleStateChange = async (e) => {
    const stateId = e.target.value

    setFormData(prev => ({
      ...prev,
      state: stateId,
      district: "",
      city: ""
    }))

    setDistricts([])
    setCities([])

    await loadDistricts(stateId)
  }

  const handleDistrictChange = async (e) => {
    const districtId = e.target.value

    setFormData(prev => ({
      ...prev,
      district: districtId,
      city: ""
    }))

    setCities([])

    await loadCities(districtId)
  }

  const handleCityChange = (e) => {
    setFormData(prev => ({
      ...prev,
      city: e.target.value
    }))
  }

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) return; // ❌ stop if errors
    const data = new FormData()

    data.append("Id", id)
    data.append("Name", formData.fullName)
    data.append("FatherName", formData.fatherName)
    data.append("Email", formData.email)
    data.append("MobileNo", formData.mobile)
    data.append("Address", formData.address)
    data.append("PanNo", formData.panNo)
    data.append("Pincode", formData.pincode)
    data.append("LocationId", formData.city)

    data.append("SelfPath", formData.selfPath)
    data.append("AadharFrantPath", formData.aadharFrantPath)
    data.append("AadharBackPath", formData.aadharBackPath)
    data.append("PancardPath", formData.pancardPath)

   if (formData.photo)
  data.append("SelfImage", formData.photo);

if (formData.aadharFrantimage)
  data.append("AadharFrantimage", formData.aadharFrantimage);

if (formData.aadharBackimage)
  data.append("AadharBackimage", formData.aadharBackimage);

if (formData.pancardimage)
  data.append("Pancardimage", formData.pancardimage);

    await axios.put(
      `https://api.ainaindia.org/api/Member/update/${id}`,
      data,
      { headers: { "Content-Type": "multipart/form-data" } }
    )

    alert("Updated Successfully")
    navigate("/memberrequestlist")
  }

  // ================= UI =================
  return (
    <div className="container mt-4">

      <div className="card">
        <div className="card-body">
          <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
            style={{
              background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
            }}
          >
            Update Member
          </h4>


          <form onSubmit={handleSubmit}>

            <div className="row">

              {/* FULL NAME */}
              <div className="col-md-4 mb-3">
                <label>Full Name</label>
                <input className="form-control" name="fullName" value={formData.fullName} onChange={handleChange} />
                {errors.fullName && (
                  <small style={{ color: "red" }}>
                    {errors.fullName}
                  </small>
                )}

              </div>

              {/* FATHER NAME */}
              <div className="col-md-4 mb-3">
                <label>Father Name</label>
                <input className="form-control" name="fatherName" value={formData.fatherName} onChange={handleChange} />
                {errors.fatherName && (
                  <small style={{ color: "red" }}>
                    {errors.fatherName}
                  </small>
                )}

              </div>

              {/* EMAIL */}
              <div className="col-md-4 mb-3">
                <label>Email</label>
                <input className="form-control" name="email" value={formData.email} onChange={handleChange} />
                {errors.email && (
                  <small style={{ color: "red" }}>
                    {errors.email}
                  </small>
                )}

              </div>

              {/* MOBILE */}
              <div className="col-md-4 mb-3">
                <label>Mobile</label>
                <input className="form-control" name="mobile" value={formData.mobile} onChange={handleChange} />
                {errors.mobile && (
                  <small style={{ color: "red" }}>
                    {errors.mobile}
                  </small>
                )}

              </div>
                         <div className="col-md-4 mb-3">
  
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

              {/* ADDRESS */}
              <div className="col-md-4 mb-3">
                <label>Address</label>
                <input className="form-control" name="address" value={formData.address} onChange={handleChange} />
                {errors.address && (
                  <small style={{ color: "red" }}>
                    {errors.address}
                  </small>
                )}

              </div>

              {/* PINCODE */}
              <div className="col-md-4 mb-3">
                <label>Pincode</label>
                <input className="form-control" name="pincode" value={formData.pincode} onChange={handleChange} />
              </div>

              {/* STATE */}
              <div className="col-md-4 mb-3">
                <label>State</label>
                <select className="form-control" value={formData.state} onChange={handleStateChange}>
                  <option value="">Select State</option>
                  {states.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              {/* DISTRICT */}
              <div className="col-md-4 mb-3">
                <label>District</label>
                <select className="form-control" value={formData.district} onChange={handleDistrictChange}>
                  <option value="">Select District</option>
                  {districts.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              {/* CITY */}
              <div className="col-md-4 mb-3">
                <label>City</label>
                <select className="form-control" value={formData.city} onChange={handleCityChange}>
                  <option value="">Select City</option>
                  {cities.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* FILES */}
              {Number(formData.memberTypeId) === 12 ? (
                <>
                  <div className="col-md-4 mb-3">
                    <label>Trademark</label>
                    <input type="file" className="form-control" name="trademarkimage" onChange={handleChange} />
                    <input type="text" className="form-control" name="trademarkpath" value={formData.trademarkpath || ""} onChange={handleChange} />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label>Company Registration Certificate</label>
                    <input type="file" className="form-control" name="companyRegistrationCertificateimage" onChange={handleChange} />
                    <input type="text" className="form-control" name="companyRegistrationCertificatepath" value={formData.companyRegistrationCertificatepath || ""} onChange={handleChange} />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label>GST Certificate</label>
                    <input type="file" className="form-control" name="gstCertificateimage" onChange={handleChange} />
                    <input type="text" className="form-control" name="gstCertificatepath" value={formData.gstCertificatepath || ""} onChange={handleChange} />
                  </div>
                </>
              ) : (
                <>
                  <div className="col-md-4 mb-3">
                    <label>Photo</label>
                    <input type="file" className="form-control" name="photo" onChange={handleChange} />
                    <input type="text" className="form-control" name="selfPath" value={formData.selfPath || ""} onChange={handleChange} />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label>Aadhaar Front</label>
                    <input type="file" className="form-control" name="aadharFrantimage" onChange={handleChange} />
                    <input type="text" className="form-control" name="aadharFrantPath" value={formData.aadharFrantPath || ""} onChange={handleChange} />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label>Aadhaar Back</label>
                    <input type="file" className="form-control" name="aadharBackimage" onChange={handleChange} />
                    <input type="text" className="form-control" name="aadharBackPath" value={formData.aadharBackPath || ""} onChange={handleChange} />
                  </div>


                </>
              )}
              <div className="col-md-4 mb-3">
                <label>PAN Card</label>
                <input type="file" className="form-control" name="pancardimage" onChange={handleChange} />
                <input type="text" className="form-control" name="pancardPath" value={formData.pancardPath || ""} onChange={handleChange} />
              </div>
            </div>

            <button className="btn btn-primary">
              Update
            </button>

          </form>

        </div>
      </div>

    </div>
  )
}

export default UpdateMemberdetails