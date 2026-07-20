import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
 import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";


function Dashboard() {
  const [data, setData] = useState([]);
  const [dashboarData, setDashboarData] = useState([]);
 const [date, setDate] = useState(new Date());

 
  const loadData = async () => {
    try {

      const res = await api.get("Member/GetIndexList?status=17");

      setData((res.data?.data || []).slice(0, 5));

    } catch (error) {

      console.log(error);

    }
  }; 
  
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

    setDashboarData(res.data?.data[0] || []);
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
    loadData();
    loadDashboardData();
  }, []);
  return (
    <div className="content-wrapper">

      <style>{`

      .react-calendar {
  border: none;
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
        body{
          background:#f4f6fb;
        }

        /* HEADER */
        .dash-header{
          background: linear-gradient(135deg, #0d6efd, #6610f2);
          color:white;
          padding:20px;
          border-radius:18px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          flex-wrap:wrap;
          gap:15px;
          box-shadow:0 10px 25px rgba(0,0,0,0.15);
          margin-bottom:20px;
        }

        .dash-header h2{
          margin:0;
          font-size:22px;
          font-weight:700;
        }

        .dash-header p{
          margin:0;
          font-size:13px;
          opacity:0.9;
        }

        .dash-logo{
          width:70px;
          height:70px;
          background:white;
          border-radius:12px;
          padding:6px;
          object-fit:contain;
        }

        /* 🔥 STATS STRIP RESPONSIVE */
        .stats-strip{
          display:flex;
          gap:15px;
          margin-bottom:25px;
          flex-wrap:wrap;
        }

        .stat-box{
          flex:1;
          min-width:250px;
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:22px;
          border-radius:18px;
          color:white;
          box-shadow:0 8px 20px rgba(0,0,0,0.12);
          position:relative;
          overflow:hidden;
          transition:0.3s;
        }

        .stat-box:hover{
          transform:translateY(-5px);
        }

        .stat-box::before{
          content:"";
          position:absolute;
          top:0;
          left:-120%;
          width:60%;
          height:100%;
          background:rgba(255,255,255,0.15);
          transform:skewX(-25deg);
          transition:0.6s;
        }

        .stat-box:hover::before{
          left:120%;
        }

        .stat-box h6{
          margin:0;
          font-size:14px;
          opacity:0.9;
        }

        .stat-box h3{
          margin:5px 0 0;
          font-size:28px;
          font-weight:800;
        }

        .icon{
          font-size:42px;
          opacity:0.85;
        }

        .blue{
          background:linear-gradient(135deg,#4e73df,#224abe);
        }

        .green{
          background:linear-gradient(135deg,#1cc88a,#13855c);
        }

        .orange{
          background:linear-gradient(135deg,#f6c23e,#dda20a);
        }

        .danger{
  background: linear-gradient(135deg,#ff6b6b,#c92a2a);
}
  .today{
  background: linear-gradient(135deg,#4dabf7,#1864ab);
}
  .month{
  background: linear-gradient(135deg,#845ef7,#5f3dc4);
}
        /* QUICK CARD */
        .quick-card{
          background:white;
          border-radius:16px;
          padding:20px;
          box-shadow:0 6px 18px rgba(0,0,0,0.08);
          height:100%;
        }

        .quick-btn{
          border-radius:12px;
          padding:12px;
          font-weight:600;
          width:100%;
        }

        /* TABLE */
        .table-card{
          background:white;
          border-radius:16px;
          padding:20px;
          box-shadow:0 6px 18px rgba(0,0,0,0.08);
          overflow-x:auto;
        }

        /* MOBILE TWEAKS */
        @media (max-width: 768px){

          .dash-header{
            flex-direction:column;
            text-align:center;
          }

          .stat-box{
            min-width:100%;
          }

          .dash-header h2{
            font-size:18px;
          }

          .icon{
            font-size:32px;
          }

          .stat-box h3{
            font-size:22px;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="dash-header">
        <div>
          <h2>All India Network Association</h2>
          <p>Member Management Dashboard</p>
        </div>

        <img
          src="/assets/images/AIA_LOGO.png"
          className="dash-logo"
          alt="logo"
        />
      </div>

      {/* STATS */}
      <div className="stats-strip">

        <div className="stat-box blue">
          <div>
            <h6>Total Members</h6>
            <h3>{dashboarData.totalMember}</h3>
          </div>
          <div className="icon">👥</div>
        </div>

        <div className="stat-box green">
          <div>
            <h6>Approved</h6>
            <h3>{dashboarData.totalApprovedMember}</h3>
          </div>
          <div className="icon">✔</div>
        </div>

        <div className="stat-box orange">
          <div>
            <h6>Pending</h6>
            <h3>{dashboarData.totalPendingMember}</h3>
          </div>
          <div className="icon">⏳</div>
        </div>  
        <div className="stat-box danger">
          <div>
            <h6>Rejected</h6>
            <h3>{dashboarData.totalRejectMember}</h3>
          </div>
          <div className="icon">⏳</div>
        </div> 
        <div className="stat-box today">
          <div>
            <h6>Today's Members</h6>
            <h3>{dashboarData.todayMember}</h3>
          </div>
          <div className="icon">⏳</div>
        </div>
        <div className="stat-box month">
          <div>
            <h6>This Month</h6>
            <h3>{dashboarData.thisMonth}</h3>
          </div>
          <div className="icon">⏳</div>
        </div>

      </div>

      {/* QUICK + NOTICE */}
      <div className="row">

        <div className="col-lg-6 col-md-12 mb-4">
          <div className="quick-card">

            <h4 className="mb-3">Quick Actions</h4>

            <div className="row g-2">

              <div className="col-12 col-md-4">
                <Link to="/confirmmemberlist" className="btn btn-primary quick-btn">
                  Confirm Member
                </Link>
              </div>

              <div className="col-12 col-md-4">
                <Link to="/memberrequestlist" className="btn btn-warning quick-btn text-white">
                  Requests
                </Link>
              </div>

              <div className="col-12 col-md-4">
                <Link to="/memberrejectlist" className="btn btn-success quick-btn">
                  Reject Members
                </Link>
              </div>

            </div>

          </div>
        </div>

        <div className="col-lg-6 col-md-12 mb-4">
  <div className="quick-card">

    <h4>Calendar</h4>

    <Calendar
      onChange={setDate}
      value={date}
      className="w-100"
    />

  </div>
</div>

      </div>

      {/* TABLE */}
      <div className="table-card">

        <h4 className="mb-3">Recent Members</h4>

        <table className="table table-responsive">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Father's Name</th>
              <th>Mobile No</th>
              <th>Email Id</th>
              {/* <th>Adress</th> */}
              {/* <th>Type</th>
              <th>Status</th> */}
            </tr>
          </thead>
          <tbody>

            {data.map((item, index) => (
              <tr key={item.id}>

                <td>{item.name}</td>
                <td>{item.fatherName}</td>
                <td>{item.mobileNo}</td>
                <td>{item.email}</td>
                {/* <td>{item.address}</td> */}

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Dashboard;