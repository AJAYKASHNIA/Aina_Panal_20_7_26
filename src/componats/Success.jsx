 import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Success() {
  const [show, setShow] = useState(false);
  const location = useLocation();

  const message = location.state?.message || "";

  useEffect(() => {
    setTimeout(() => setShow(true), 200);
  }, []);

  return (
    <div className="content-wrapper">
      <style>{`
        .success-wrapper{
          min-height:85vh;
          display:flex;
          align-items:center;
          justify-content:center;
          background: linear-gradient(135deg,#eef2f3,#dfe9f3);
          padding:20px;
        }

        .success-card{
          width:100%;
          max-width:650px;
          background:#fff;
          padding:30px;
          border-radius:18px;
          box-shadow:0 10px 30px rgba(0,0,0,0.1);
          transform:${show ? "translateY(0)" : "translateY(25px)"};
          opacity:${show ? "1" : "0"};
          transition:0.5s ease;
        }

        .org-badge{
          display:flex;
          align-items:center;
          justify-content:center;
          gap:12px;
          padding:14px 18px;
          border-radius:18px;
          background:linear-gradient(90deg,#ff6f0f,#ff9248);
          color:#fff;
          margin-bottom:20px;
        }

        .org-logo{
          width:70px;
          height:70px;
          background:#fff;
          border-radius:14px;
          padding:6px;
          object-fit:contain;
        }

        .org-text h3{
          margin:0;
          font-size:16px;
          font-weight:800;
        }

        .org-text p{
          margin:0;
          font-size:12px;
        }

        .check-circle{
          width:85px;
          height:85px;
          background:#28a745;
          border-radius:50%;
          display:flex;
          align-items:center;
          justify-content:center;
          margin:15px auto;
        }

        .check-circle span{
          font-size:40px;
          color:#fff;
          font-weight:bold;
        }

        .title{
          text-align:center;
          font-size:24px;
          font-weight:700;
          color:#333;
          margin-bottom:20px;
        }

        .message-box{
          background:#f8fafc;
          border:1px solid #e5e7eb;
          border-radius:12px;
          padding:20px;
          white-space:pre-line;
          line-height:1.8;
          font-size:14px;
        }

        .btn-home{
          margin-top:20px;
          border-radius:12px;
          font-weight:600;
        }
      `}</style>

      <div className="success-wrapper">
        <div className="success-card">

          <div className="org-badge">
            <img
              src="/assets/images/AIA_LOGO.png"
              alt="logo"
              className="org-logo"
            />

            <div className="org-text">
              <h3>ALL INDIA NETWORK ASSOCIATION</h3>
              <p>Success Membership</p>
            </div>
          </div>

          <div className="check-circle">
            <span>✓</span>
          </div>

          <div className="title">
            Registration Successful
          </div>

        <div
  className="message-box"
  dangerouslySetInnerHTML={{ __html: message }}
/>

          <div className="text-center">
            <Link to="/" className="btn btn-success btn-home">
              Go to Login
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Success;