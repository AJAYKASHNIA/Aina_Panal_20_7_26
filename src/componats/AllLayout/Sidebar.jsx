import { Link } from 'react-router-dom'
import React, { useContext } from 'react'
import { UserContext } from "../UserContext";
import { useNavigate } from "react-router-dom";

function Sidebar({ role, open, setOpen }) {

  const { user } = useContext(UserContext);
  const navigate = useNavigate();


  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.href = '/'
  }

  return (
    <>

      <style>{`
.member-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #f1f5ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: bold;
  color: #0d6efd;
  border: 2px solid #e6ecff;
}

.member-label {
  font-size: 12px;
  font-weight: 600;
  color: #0d6efd;
  letter-spacing: 1px;
}
  .sidebar {
  z-index: 1001 !important;
}
`}</style>

      {/* BACKDROP (ONLY ADD) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.4)",
            zIndex: 999
          }}
        />
      )}

      {/* ONLY ADD ACTIVE CLASS */}
      <nav className={`sidebar sidebar-offcanvas ${open ? "active" : ""}`} id="sidebar">

        <ul className="nav card">

          {/* ================= ADMIN ================= */}
          {role === "Admin" && (
            <>
              <div className="member-card text-center p-3">

                <div className="avatar mx-auto mb-2">
                  <h6>{user?.name?.charAt(0).toUpperCase()}</h6>
                </div>

                <div className="member-label">
                  {user?.email}
                </div>

              </div>

              <li className="nav-item">
                <Link className="nav-link" to="/dashboard" onClick={() => setOpen(false)}>
                  <i className="mdi mdi-grid-large menu-icon"></i>
                  <span className="menu-title">Dashboard</span>
                </Link>
              </li>

              {/* REQUEST */}
              <li className="nav-item">
                <a className="nav-link" data-bs-toggle="collapse" href="#ui-request">
                  <i className="menu-icon mdi mdi-floor-plan"></i>
                  <span className="menu-title">Request</span>
                  <i className="menu-arrow"></i>
                </a>

                <div className="collapse" id="ui-request">
                  <ul className="nav flex-column sub-menu">

                    <li className="nav-item">
                      <Link className="nav-link" to="/memberrequestlist" onClick={() => setOpen(false)}>
                        Request Member
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/confirmmemberlist" onClick={() => setOpen(false)}>
                        Confirm Member
                      </Link>
                    </li>
   <li className="nav-item">
                      <Link
                        className="nav-link"
                        to="/corporatememberrequestlist/10"
                        onClick={() => setOpen(false)}
                      >
                        Premium Member
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/corporatememberrequestlist/11" onClick={() => setOpen(false)}>
                        Ordinary Member
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/corporatememberrequestlist/12" onClick={() => setOpen(false)}>
                        Corporate Member
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/memberrejectlist" onClick={() => setOpen(false)}>
                        Reject Member
                      </Link>
                    </li> 
                     <li className="nav-item">
                      <Link className="nav-link" to="/pending-payment" onClick={() => setOpen(false)}>
                       Pending Payment
                      </Link>
                    </li>

                    {/* <li className="nav-item">
                      <Link className="nav-link" to="/corporatememberrequestlist" onClick={() => setOpen(false)}>
                        Request Corporate Member
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/corporatememberrejectlist" onClick={() => setOpen(false)}>
                        Reject Corporate Member
                      </Link>
                    </li> */}
                 
                  </ul>
                </div>
              </li>



              {/* MASTER */}
              <li className="nav-item">
                <a className="nav-link" data-bs-toggle="collapse" href="#ui-mater">
                  <i className="menu-icon mdi mdi-floor-plan"></i>
                  <span className="menu-title">Master</span>
                </a>

                <div className="collapse" id="ui-mater">
                  <ul className="nav flex-column sub-menu">

                    <li className="nav-item">
                      <Link className="nav-link" to="/mastertype" onClick={() => setOpen(false)}>
                        MasterType List
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/mastertypedetail" onClick={() => setOpen(false)}>
                        MasterTypeDetail List
                      </Link>
                    </li>

                  </ul>
                </div>
              </li>

              {/* LOCATION */}
              <li className="nav-item">
                <a className="nav-link" data-bs-toggle="collapse" href="#ui-location">
                  <i className="menu-icon mdi mdi-floor-plan"></i>
                  <span className="menu-title">Location</span>
                </a>

                <div className="collapse" id="ui-location">
                  <ul className="nav flex-column sub-menu">

                    <li className="nav-item">
                      <Link className="nav-link" to="/statelist" onClick={() => setOpen(false)}>
                        State List
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/districtlist" onClick={() => setOpen(false)}>
                        District List
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/citylist" onClick={() => setOpen(false)}>
                        Block List
                      </Link>
                    </li>

                  </ul>
                </div>
              </li>

              {/* WEBSITE (RESTORED - NOT REMOVED) */}
              <li className="nav-item">
                <a className="nav-link" data-bs-toggle="collapse" href="#ui-website">
                  <i className="menu-icon mdi mdi-floor-plan"></i>
                  <span className="menu-title">Website</span>
                  <i className="menu-arrow"></i>
                </a>

                <div className="collapse" id="ui-website">
                  <ul className="nav flex-column sub-menu">

                    <li className="nav-item">
                      <Link className="nav-link" to="/websites" onClick={() => setOpen(false)}>
                        Website Data
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/websitesdatalist" onClick={() => setOpen(false)}>
                        Website Data List
                      </Link>
                    </li>

                  </ul>
                </div>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  onClick={() => {
                    localStorage.removeItem('token');
                    window.location.href = '/';
                    setOpen(false);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <i className="mdi mdi-power menu-icon text-danger"></i>
                  <span className="menu-title">Sign Out</span>
                </a>
              </li>


            </>
          )}

          {/* ================= MEMBER ================= */}
          {role === "Member" && (
            <>
              <div className="member-card text-center p-3">

                <div className="avatar mx-auto mb-2">
                  <h6>{user?.name?.charAt(0).toUpperCase()}</h6>
                </div>

                <div className="member-label">
                  MEMBER
                </div>

              </div>
              <li className="nav-item">
                <Link className="nav-link" to="/mdashboard" onClick={() => setOpen(false)}>

                  <span className="menu-title">Dashboard</span>
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/profile" onClick={() => setOpen(false)}>
                  <span className="menu-title">My Profile</span>

                </Link>
              </li>


              <li className="nav-item">
                <button
                  className="nav-link"
                  onClick={() => {
                    const link = `${window.location.origin}/register?ref=${user?.code || ""}`;

                    navigator.clipboard.writeText(link);

                    alert("Referral link copied!");
                  }}
                >
                  <span className="menu-title">Copy Referral Link</span>
                </button>
              </li>


              <li className="nav-item">
                <a
                  className="nav-link"
                  onClick={() => {
                    localStorage.removeItem('token');
                    window.location.href = '/';
                    setOpen(false);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <i className="mdi mdi-power menu-icon text-danger"></i>
                  <span className="menu-title">Sign Out</span>
                </a>
              </li>
            </>
          )}

        </ul>
      </nav>
    </>
  )
}

export default Sidebar