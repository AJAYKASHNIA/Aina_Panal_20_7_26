import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext";
import api from "../../api";

function RenewSession() {
    const navigate = useNavigate();

     // ✅ UserContext se user lo
    const { user } = useContext(UserContext);
    const [members, setMembers] = useState([]);
    const [membersFeeMode, setMembersFeeMode] = useState([]);
     
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        memberType: "",
        paymentMode: "",
        masterFeeid: "",
        masterFee: "",
    });

  //console.log("USER IN RENEWAL:", user);
    // ================= VALIDATION =================
    const validate = () => {
        let tempErrors = {};

        if (!formData.memberType) tempErrors.memberType = "Member type is required";
        if (!formData.paymentMode) tempErrors.paymentMode = "Payment mode is required";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    // ================= LOAD DATA =================
    const loadMembers = async () => {
        try {
            const res = await api.get("Member/GetMemberType");
            setMembers(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const loadMemberFeeMode = async () => {
        try {
            const res = await api.get("Member/GetMemberFeeMode");
            setMembersFeeMode(res.data || []);
        } catch (error) {
            console.log(error);
        }
    };

    // ================= MEMBER TYPE CHANGE =================
    const handleFeetypeChange = async (e) => {
        const id = e.target.value;

        setFormData((prev) => ({
            ...prev,
            memberType: id,
        }));

        if (!id) return;

        try {
            const res = await api.get(`Member/GetMemberTypefee?id=${id}`);

            setFormData((prev) => ({
                ...prev,
                masterFeeid: res.data[0]?.id || "",
                masterFee: res.data[0]?.name || "",
            }));
        } catch (error) {
            console.log(error);
        }
    };

    // ================= SUBMIT =================
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

         if (!user?.id) {
            alert("User Id not found");
            return;
        }
        try {
            const payload = {
                Id: user?.id, // 👈 USER ID
                MemberTypeId: Number(formData.memberType),
                MemberFeeId: Number(formData.masterFeeid),
                MemberPaymentModeId: Number(formData.paymentMode),
            };

            const response = await api.post("Member/CreateRenewal", payload);

            console.log(response.data);

            if (response.data.success) {
                navigate("/mdashboard");
            } else {
                alert(response.data.message || "Something went wrong");
            }
        } catch (error) {
            console.log(error);

            alert(
                error?.response?.data?.message || "Data Not Submitted"
            );
        }
    };

    // ================= USE EFFECT =================
    useEffect(() => {
        loadMembers();
        loadMemberFeeMode();
    }, []);

    return (
      
 
<div className="d-flex justify-content-center align-items-center  card"  >
        <div className="col-6 grid-margin stretch-card flex-column">

            <div className="card">
                <div className="card-body">
                    <h4
                        className="card-title text-white p-3 rounded"
                        style={{
                            background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))"
                        }}
                    >
                        Renewal
                    </h4>
                    <form className="forms-sample" onSubmit={handleSubmit}>

                        <div className="row">
 <input
                    type="hidden"
                    className="form-control mb-3"
                    value={user?.id || ""}
                    readOnly
                />
                            {/* MEMBER TYPE */}
                            <div className="col-md-12">
                                <div className="form-group">
                                    <label>Member</label>

                                    <select
                                        className="form-control"
                                        value={formData.memberType}
                                        onChange={handleFeetypeChange}
                                    >
                                        <option value="">Select Member Type</option>

                                        {members.map((item) => (
                                            <option key={item.id} value={item.id}>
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

                            {/* MEMBER FEE */}
                            <div className="col-md-12">
                                <div className="form-group">
                                    <label>Member Fee</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.masterFee}
                                        readOnly
                                    />
                                </div>
                            </div>

                            {/* PAYMENT MODE */}
                            <div className="col-md-12">
                                <div className="form-group">
                                    <label>Payment Mode</label>

                                    <select
                                        className="form-control"
                                        value={formData.paymentMode}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                paymentMode: e.target.value,
                                            })
                                        }
                                    >
                                        <option value="">Select Payment Mode</option>

                                        {membersFeeMode.map((item) => (
                                            <option key={item.id} value={item.id}>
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

                            {/* QR CODE */}
                            {Number(formData.paymentMode) === 15 && (
                                <div className="col-md-4 mt-4">
                                    <div className="card shadow-sm">
                                        <div className="card-body text-center">

                                            <h5>Scan & Pay</h5>

                                            <img
                                                src="/images/qrcode.png"
                                                alt="QR Code"
                                                style={{
                                                    width: "220px",
                                                    height: "220px",
                                                    objectFit: "contain",
                                                }}
                                            />

                                            <p className="text-muted">
                                                Scan QR for Payment
                                            </p>

                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary mt-3"
                        >
                            Submit
                        </button>

                    </form>

                </div>
            </div>

        </div>
        </div>
         
    );
}

export default RenewSession;