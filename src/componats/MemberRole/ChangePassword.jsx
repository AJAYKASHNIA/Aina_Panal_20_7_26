import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext";
import api from "../../api";

function ChangePassword() {
      const navigate = useNavigate();
     const { user } = useContext(UserContext);
    const [formData, setFormData] = useState({
        username: "",

        newPassword: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    // ================= HANDLE CHANGE =================
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // ================= VALIDATION =================
    const validate = () => {
        let temp = {};

        if (!formData.username) temp.username = "Username is required";

        if (!formData.newPassword) temp.newPassword = "New password is required";
        if (formData.newPassword.length < 6)
            temp.newPassword = "Password must be at least 6 characters";

        if (formData.newPassword !== formData.confirmPassword)
            temp.confirmPassword = "Passwords do not match";

        setErrors(temp);

        return Object.keys(temp).length === 0;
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
            setLoading(true);

            const payload = {
                Id: user?.id,
                username: formData.username,
                newPassword: formData.newPassword,
            };

            const res = await api.post("Member/UpdatePassword", payload);

            alert(res.data.message || "Password changed successfully");

             navigate("/mdashboard");

        } catch (error) {
            console.log(error);
            alert(
                error?.response?.data?.message || "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">

            <div className="card shadow-lg p-4" style={{ maxWidth: "500px", margin: "auto" }}>


                <h4
                    className="card-title text-white p-3 rounded"
                    style={{
                        background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))"
                    }}
                >
                    Change Password
                </h4>

                <form onSubmit={handleSubmit}>

 <input
                    type="hidden"
                    className="form-control mb-3"
                    value={user?.id || ""}
                    readOnly
                />
                    {/* USERNAME */}
                    <div className="mb-3">
                        <label>Username</label>
                        <input
                            type="text"
                            name="username"
                            className="form-control"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Enter username"
                        />
                        {errors.username && (
                            <small className="text-danger">{errors.username}</small>
                        )}
                    </div>



                    {/* NEW PASSWORD */}
                    <div className="mb-3">
                        <label>New Password</label>
                        <input
                            type="password"
                            name="newPassword"
                            className="form-control"
                            value={formData.newPassword}
                            onChange={handleChange}
                            placeholder="Enter new password"
                        />
                        {errors.newPassword && (
                            <small className="text-danger">{errors.newPassword}</small>
                        )}
                    </div>

                    {/* CONFIRM PASSWORD */}
                    <div className="mb-3">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            className="form-control"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm new password"
                        />
                        {errors.confirmPassword && (
                            <small className="text-danger">{errors.confirmPassword}</small>
                        )}
                    </div>

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        className="btn btn-primary "
                        disabled={loading}
                    >
                        {loading ? "Updating..." : "Change Password"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default ChangePassword;