import React, { useEffect, useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { QRCodeCanvas } from "qrcode.react";
import api from "../../api";

const MemberDashboard = () => {

  const [user, setUser] = useState({})
  const cardRef = useRef();
 const [dashboarData, setDashboarData] = useState([]);
  const [copied, setCopied] = useState(false);

  const [profileImage, setProfileImage] = useState("");

  // ================= Membership ID Copied =================
  const handleCopy = () => {
    navigator.clipboard.writeText(user.code);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };
  // ================= API CALL =================
  useEffect(() => {

    const token = localStorage.getItem("token");

    fetch("https://api.ainaindia.org/api/UserDetails/Index", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })
      .then(async (res) => {

        const data = await res.json();

        console.log(data);

        if (res.ok) {
          setUser(data.data[0]);
        }

      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  // ================= PNG DOWNLOAD =================
const loadDashboardData = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    console.log("Token not found");
    return;
  }

  try {
    const res = await api.get("UserDetails/GetDashboard", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(res.data);
    setDashboarData(res.data?.data[0] || []);
  } catch (error) {
    console.log(error.response?.data || error);
  }
};

useEffect(() => {
  loadDashboardData();
}, []);
  const loadImageAsBase64 = (url) => {
    return new Promise((resolve, reject) => {

      const img = new Image();

      img.crossOrigin = "anonymous";

      img.onload = () => {

        const canvas = document.createElement("canvas");

        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(img, 0, 0);

        resolve(canvas.toDataURL("image/png"));
      };

      img.onerror = reject;

      img.src = url;

    });
  };

  useEffect(() => {
    if (user?.selfPath) {
      loadImageAsBase64(user.selfPath)
        .then(setProfileImage)
        .catch(console.error);
    }
  }, [user]);




  const downloadCard = async () => {
    try {
      const card = cardRef.current;

      const originalWidth = card.style.width;
      const originalMaxWidth = card.style.maxWidth;

      // Download ke time fixed size
      card.style.width = "380px";
      card.style.maxWidth = "380px";

      await new Promise(resolve => setTimeout(resolve, 500));

      const canvas = await html2canvas(card, {
        scale: 4,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
      });

      // Restore
      card.style.width = originalWidth;
      card.style.maxWidth = originalMaxWidth;

      const link = document.createElement("a");
      link.download = "member-id-card.png";
      link.href = canvas.toDataURL("image/png");
      link.click();

    } catch (err) {
      console.log(err);
    }
  };



  // ================= PDF DOWNLOAD =================


  const downloadPDF = async () => {
    try {
      const card = cardRef.current;

      if (!card) return;

      await document.fonts.ready;
      await new Promise(resolve => setTimeout(resolve, 1000));

      const canvas = await html2canvas(card, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");

      // 🔥 CUSTOM PAGE SIZE (YAHAN CONTROL KARO)
      const pageWidth = 100;   // A4 width (mm)
      const pageHeight = 220;  // A4 height (mm)

      const pdf = new jsPDF({
        orientation: "p",
        unit: "mm",
        format: [pageWidth, pageHeight], // 👈 CUSTOM SIZE HERE
      });

      // Card size control (YAHAN CHANGE KARO)
      const cardWidth = 80; // mm (aap yahan increase/decrease kar sakte ho)

      const cardHeight = (canvas.height * cardWidth) / canvas.width;

      // Center position (auto adjust)
      const x = (pageWidth - cardWidth) / 2;
      const y = 10;

      pdf.addImage(
        imgData,
        "PNG",
        x,
        y,
        cardWidth,
        cardHeight
      );

      pdf.save(`${user.code}-IDCARD.pdf`);

    } catch (error) {
      console.error(error);
    }
  };


  const getProxyImage = (url) => {
    if (!url) return "";

    return `https://images.weserv.nl/?url=${url.replace("https://", "")}`;
  };
  return (
    <>
      <style>{`

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:sans-serif;
        }

        body{
          background:#f4f6fb;
        }

        .main-content{
          padding:30px;
          min-height:100vh;
          background:#f4f6fb;
        }

        .stats-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
          gap:20px;
        }

        .card{
          background:#fff;
          border-radius:18px;
          padding:25px;
          box-shadow:0 2px 12px rgba(0,0,0,0.05);
        }

        .referral-card{
          background:linear-gradient(to right,#2563eb,#4f46e5);
          color:white;
        }

        .progress{
          width:100%;
          height:10px;
          background:#e2e8f0;
          border-radius:20px;
          margin-top:18px;
        }

        .progress-fill{
          width:100%;
          height:100%;
          background:#22c55e;
          border-radius:20px;
        }

        .copy-btn{
          margin-top:15px;
          border:none;
          background:#dbeafe;
          color:#2563eb;
          padding:10px 18px;
          border-radius:10px;
          cursor:pointer;
          font-weight:600;
        }

        /* ID CARD */
        .id-container{
          background:white;
          margin-top:30px;
          padding:30px;
          border-radius:20px;
          box-shadow:0 2px 12px rgba(0,0,0,0.05);
          text-align:center;
        }

        .section-title{
          margin-bottom:30px;
          color:#111827;
        }

       .id-card{
  width:380px;
  max-width:100%;
  margin:auto;
  overflow:visible;
  transform: scale(1);
}

        .id-top{
          background:linear-gradient(to right,#0f172a,#2563eb);
          color:white;
          padding:25px 20px 80px;
          display:flex;
          align-items:center;
          gap:15px;
        }

        .photo-circle {
  width: 120px;
  height: 120px;
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  overflow: hidden;

  margin: 0 auto;   /* 🔥 THIS IS IMPORTANT */
  position: relative;
      margin-top: 10px;
}

        .id-bottom{
          background:white;
          padding:10px 20px 25px;
          text-align:center;
           
        }

        .member-btn {
          background:#f1f5ff;
          color:#0d6efd;
          border:1px solid #dbe7ff;
          padding:6px 18px;
          border-radius:50px;
          font-size:12px;
          font-weight:600;
          text-transform:uppercase;
          margin:10px 0;
        }

        .member-info{
          margin-top:10px;
          text-align:left;
        }

        .row-item{
          display:flex;
          justify-content:space-between;
          padding:6px 0;
          border-bottom:1px solid #f1f1f1;
        }

        .label{
          font-size:11px;
          font-weight:700;
          color:black;
        }

        .value{
          font-size:12px;
          font-weight:600;
          color:#111827;
        }

        /* QR SECTION */
        .qr-section {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 12px;
          padding-top: 10px;
          
        }

        .qr-box {
          width: 85px;
          height: 85px;
        }

        .qr-text p {
          margin: 0;
          font-size: 12px;
          font-weight: 600;
          color: #111827;
        }

        .qr-text small {
          font-size: 10px;
          color: #6b7280;
        }

        /* BUTTONS */
        .action-buttons{
          display:flex;
          gap:10px;
          justify-content:center;
          margin-top:20px;
          flex-wrap:wrap;
        }

        .btn-action{
          border:none;
          padding:10px 18px;
          border-radius:10px;
          font-weight:600;
          cursor:pointer;
        }

        .download{
          background:#16a34a;
          color:white;
        }

        .print{
          background:#2563eb;
          color:white;
        }


        /* ================= MOBILE RESPONSIVE ================= */

@media (max-width: 768px) {

  .main-content{
    padding:15px;
  }

  .stats-grid{
    grid-template-columns:1fr;
  }

  .card{
    padding:18px;
  }

  .id-container{
    padding:15px;
  }

  .section-title{
    font-size:22px;
  }

   .id-card{
  width:380px;
  max-width:100%;
  margin:auto;
  overflow:visible;
  transform: scale(1);
}

  .id-top{
    padding:15px !important;
    height:auto !important;
    gap:10px !important;
  }

  .id-top img{
    max-width:100%;
  }

  .photo-circle{
    width:100px;
    height:100px;
    margin-top:15px;
  }

  .id-bottom{
    padding:10px 15px 20px;
  }

  .id-bottom h3{
    font-size:18px;
    word-break:break-word;
  }

  .member-btn{
    font-size:11px;
    padding:6px 12px;
  }

  .row-item{
    gap:10px;
    align-items:flex-start;
  }

  .label{
          font-size:10px;
          font-weight:700;
          color:black;
        }

  .value{
    font-size:11px;
    text-align:right;
    word-break:break-word;
    max-width:55%;
  }

  .qr-section{
    flex-direction:column;
    text-align:center;
  }

  .qr-box{
    margin:auto;
  }

  .action-buttons{
    flex-direction:column;
    width:100%;
  }

  .btn-action{
    width:100%;
  }

  
}


/* Extra Small Devices */

@media (max-width: 480px){

 .id-card{
  width:380px;
  min-height:700px;
  margin:auto;
  border-radius:25px;
  overflow:visible;
  position:relative;
  background:#fff;
  box-shadow:0 10px 25px rgba(0,0,0,0.15);
}

  .id-top{
    flex-direction:column;
    justify-content:center;
    text-align:center;
  }

  .id-top h2{
    font-size:16px !important;
    line-height:22px !important;
    letter-spacing:1px !important;
  }

  .id-top span{
    font-size:10px !important;
    letter-spacing:3px !important;
  }

  .photo-circle{
    width:90px;
    height:90px;
  }

  .id-bottom h3{
    font-size:16px;
  }

  .member-info{
    margin-top:15px;
  }

 .row-item{
    gap:10px;
    align-items:flex-start;
  }

  .value{
   
    max-width:100%;
    text-align:left;
  }
}

      `}</style>

      <div className="main-content">

        {/* STAT CARDS */}
        <div className="stats-grid">

          <div className="card referral-card">
            <h5>TOTAL REFERRALS</h5>
            <h1>{dashboarData.totalReferrals}</h1>
            <p>Start referring to grow team</p>
          </div>

          <div className="card">
            <h5>PROFILE STATUS</h5>
            <h2>Active</h2>
            <div className="progress">
              <div className="progress-fill"></div>
            </div>
          </div>

          <div className="card">
            <h5>MEMBERSHIP ID</h5>
            <h2>{user.code}</h2>

            <button className="copy-btn" onClick={handleCopy}>
              {copied ? "Membership ID Copy" : "COPY ID"}
            </button>
          </div>

        </div>

        {/* ID CARD */}
        <div className="id-container">

          <h2 className="section-title">Digital Identity Card</h2>

          <div className="id-card" ref={cardRef}>

            <div
              className="id-top"
              style={{
                width: "100%",
                height: "120px",
                background: "#05070d",
                borderTopLeftRadius: "25px",
                borderTopRightRadius: "25px",
                display: "flex",
                alignItems: "center",
                padding: "0 25px",
                boxSizing: "border-box",
                gap: "18px",
              }}
            >
              {/* Logo */}
              <div
                style={{
                  width: "85px",
                  height: "85px",
                  background: "#fff",
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  flexShrink: 0,
                  boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                }}
              >
                <img
                  src="/assets/images/AIA_LOGO.png"
                  alt="AIA Logo"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",

                  }}
                />
              </div>

              {/* Text Section */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    color: "#fff",
                    fontSize: "24px",
                    fontWeight: "800",
                    lineHeight: "28px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                  }}
                >
                  ALL INDIA NETWORK
                </h2>

                <span
                  style={{
                    color: "#cfcfcf",
                    fontSize: "12px",
                    letterSpacing: "6px",
                    marginTop: "6px",
                    textTransform: "uppercase",
                  }}
                >
                  ASSOCIATION
                </span>
              </div>
            </div>

            {/* PHOTO */}
            <div className="photo-circle">
              <img
                src={getProxyImage(user?.selfPath)}
                alt="profile"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            <div className="id-bottom">

              <h3>{user.name}</h3>

              <button className="member-btn">
                {user.designationName}
              </button>

              <h5>{user.code}</h5>

              <div className="member-info">

                <div className="row-item">
                  <span className="label">FATHER'S NAME</span>
                  <span className="value">{user.fatherName}</span>
                </div>
                <div className="row-item">
                  <span className="label">DISTRICT</span>
                  <span className="value">{user.districtName}</span>
                </div>


                <div className="row-item">
                  <span className="label">STATE</span>
                  <span className="value">{user.stateName}</span>
                </div>
                 <div className="row-item">
                <span className="label">Valid Until</span>
                 <span className="value">{user.endDate}</span>
                </div>
              </div>

              {/* 🔥 QR CODE ADDED HERE */}
              <div className="qr-section">

                <div className="qr-box">
                  <QRCodeCanvas
                    value={`https://ainaindia.org/verifymember/${user.id}`}
                    size={80}
                  />
                </div>

                <div className="qr-text">
                  <p><b>Scan to View Details</b></p>
                  <small>All India Network Association</small>
                  <div style={{ fontSize: "10px", color: "#6b7280" }}>
                    Verified Member
                  </div>
                </div>

              </div>



            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="action-buttons">

            <button className="btn-action download" onClick={downloadCard}>
              DOWNLOAD PNG
            </button>

            <button className="btn-action download" onClick={downloadPDF}>
              DOWNLOAD PDF
            </button>

          </div>

        </div>

      </div>
    </>
  );
};

export default MemberDashboard;