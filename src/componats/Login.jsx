 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import api from "../api";
 

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

 const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await api.post("Login/Login/login", {
      userName: username,
      password: password,
    });

    const token = response.data.token;

    const decoded = jwtDecode(token);

    const role =
      decoded?.role ||
      decoded?.Role ||
      decoded[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ];

    // Save new session
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);

    // 🔥 Notify all other tabs
    localStorage.setItem("loginEvent", Date.now().toString());

    // Redirect
    if (role === "Admin") {
      window.location.href = "/dashboard";
    } else {
      window.location.href = "/mdashboard";
    }

  } catch (error) {
    console.log(error);

 
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.Message ||
      "Login Failed";

    alert(message);
  }
};

  return (
    <>
      <style>{`
      
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:'Poppins',sans-serif;
      }

      body{
        overflow:hidden;
      }

      .container{
        width:100%;
        height:100vh;
        display:flex;
        background:#f5f7fb;
      }

      /* LEFT SIDE */

      .left-side{
        flex:1;
        position:relative;
        overflow:hidden;
        background:#0f172a;
      }

      .left-side img{
        width:100%;
        height:100%;
        object-fit:cover;
      }

      .overlay{
        position:absolute;
        inset:0;
        background:linear-gradient(
          to bottom right,
          rgba(37,99,235,0.8),
          rgba(15,23,42,0.8)
        );

        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;
        color:white;
        padding:40px;
        text-align:center;
      }

      .overlay h1{
        font-size:52px;
        font-weight:700;
        margin-bottom:20px;
      }

      .overlay p{
        font-size:18px;
        max-width:500px;
        line-height:1.7;
        color:#e2e8f0;
      }

      /* RIGHT SIDE */

      .right-side{
        width:450px;
        background:white;
        display:flex;
        justify-content:center;
        align-items:center;
        padding:40px;
      }

      .login-card{
        width:100%;
      }

      .logo{
        text-align:center;
        margin-bottom:20px;
      }

      .logo img{
        width:100px;
        height:90px;
        object-fit:contain;
      }

      .title{
        text-align:center;
        font-size:36px;
        font-weight:700;
        color:#111827;
        margin-bottom:10px;
      }

      .subtitle{
        text-align:center;
        color:#6b7280;
        margin-bottom:35px;
      }

      .input-group{
        margin-bottom:22px;
      }

      .input-group label{
        display:block;
        margin-bottom:8px;
        font-size:14px;
        font-weight:600;
        color:#374151;
      }

      .input-group input{
        width:100%;
        height:55px;
        border:1px solid #d1d5db;
        border-radius:14px;
        padding:0 18px;
        font-size:15px;
        transition:0.3s;
        outline:none;
      }

      .input-group input:focus{
        border-color:#2563eb;
        box-shadow:0 0 0 4px rgba(37,99,235,0.15);
      }

      .login-btn{
        width:100%;
        height:55px;
        border:none;
        border-radius:14px;
        background:linear-gradient(135deg,#2563eb,#4f46e5);
        color:white;
        font-size:17px;
        font-weight:600;
        cursor:pointer;
        transition:0.3s;
      }

      .login-btn:hover{
        transform:translateY(-2px);
        box-shadow:0 12px 25px rgba(37,99,235,0.3);
      }

      .footer{
        margin-top:25px;
        text-align:center;
        font-size:13px;
        color:#9ca3af;
      }

      /* MOBILE */

      @media(max-width:900px){

        .left-side{
          display:none;
        }

        .right-side{
          width:100%;
        }
      }

      `}</style>

      <div className="container">
        
        {/* LEFT SIDE */}

        <div className="left-side">

          <img
            src="/assets/images/bg.jpeg"
            alt="background"
          />

          <div className="overlay">

            <h1>Welcome Back</h1>

            <p>
              Securely access your dashboard and manage everything
              with a modern and beautiful experience.
            </p>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="right-side">

          <div className="login-card">

            <div className="logo">
              <img
                src="/assets/images/AIA_LOGO.png"
                alt="logo"
              />
            </div>

            <div className="title">
              Sign In
            </div>

            <div className="subtitle">
              Login to continue to your account
            </div>

            <form onSubmit={handleLogin}>

              <div className="input-group">

                <label>Username</label>

                <input
                  type="text"
                  placeholder="Enter Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />

              </div>

              <div className="input-group">

                <label>Password</label>

                <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

              </div>

              <button type="submit" className="login-btn">
                Login
              </button>

            </form>

            <div className="footer">
              © 2026 All Rights Reserved
            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Login;