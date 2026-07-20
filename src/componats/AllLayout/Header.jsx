import React, { useContext } from 'react'
import { UserContext } from "../UserContext";
import { useNavigate } from "react-router-dom";

function Header({ toggleSidebar }) {

  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.href = '/'
  }

  return (
    <>
      <nav className="navbar default-layout col-lg-12 col-12 p-0 fixed-top d-flex align-items-top flex-row  headerLight">

        {/* ================= LOGO ================= */}
        <div className="text-center navbar-brand-wrapper d-flex align-items-center justify-content-start">

          <div className="me-3">
            <button
              className="navbar-toggler navbar-toggler align-self-center"
              type="button"
              data-bs-toggle="minimize"
            >
              <span className="icon-menu"></span>
            </button>
          </div>

          <div>
            <a className="navbar-brand brand-logo">
              <img src="/assets/images/AIA_LOGO.png" alt="logo" />
            </a>

            <a className="navbar-brand brand-logo-mini">
              <img src="/assets/images/logo-mini.svg" alt="logo" />
            </a>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="navbar-menu-wrapper d-flex align-items-top">

          {/* ================= WELCOME ================= */}
          <ul className="navbar-nav">
            <li className="nav-item fw-semibold d-none d-lg-block ms-0">

              <h1 className="welcome-text">
                Good Morning,
                <span className="text-black fw-bold">
                  {' '} {user?.name || 'User'}
                </span>
              </h1>

              <h3 className="welcome-sub-text">
                Your performance summary this week
              </h3>

            </li>
          </ul>

          {/* ================= RIGHT MENU ================= */}
          <ul className="navbar-nav ms-auto">

            {/* USER NAME */}
            <li className="nav-item d-none d-lg-block">
              <h5
                className="d-flex align-items-center px-3 py-2"
                style={{
                  backgroundColor: "#eaf3ff",
                  borderRadius: "8px",
                  width: "fit-content"
                }}
              >
                <i
                  className="fa fa-user-circle me-2"
                  style={{ fontSize: "28px", color: "blue" }}
                ></i>

                {user?.name}
              </h5>
            </li>

            {/* USER DROPDOWN */}
            <li className="nav-item dropdown d-none d-lg-block user-dropdown">

              <a
                className="nav-link"
                id="UserDropdown"
                href="#"
                data-bs-toggle="dropdown"
              >
                <img
                  className="img-xs rounded-circle"
                  src={
                    user?.selfPath &&
                      user.selfPath.replace(/\/$/, "") !== "https://api.ainaindia.org/Upload"
                      ? user.selfPath
                      : "/assets/images/AIA_LOGO.png"
                  }
                  alt="Profile"
                />
              </a>

              <div className="dropdown-menu dropdown-menu-right navbar-dropdown">

                <div className="dropdown-header text-center">

                  <p className="mb-1 mt-3 fw-semibold">
                    {user?.name}
                  </p>

                  <p className="fw-light text-muted mb-0">
                    {user?.email}
                  </p>

                </div>

                <a
                  className="dropdown-item"
                  onClick={() => navigate("/profile")}
                  style={{ cursor: "pointer" }}
                >
                  <i className="mdi mdi-account-outline text-primary me-2"></i>
                  My Profile
                </a> 
                 <a
                  className="dropdown-item"
                  onClick={() => navigate("/changepassword")}
                  style={{ cursor: "pointer" }}
                >
                  <i className="mdi mdi-account-outline text-primary me-2"></i>
                  Change password
                </a>

                <a
                  className="dropdown-item"
                  onClick={handleLogout}
                  style={{ cursor: "pointer" }}
                >
                  <i className="mdi mdi-power text-primary me-2"></i>
                  Sign Out
                </a>

              </div>
            </li>

          </ul>

          {/* ================= MOBILE MENU (FIXED) ================= */}
          <button
            className="navbar-toggler navbar-toggler-right d-lg-none align-self-center"
            type="button"
            onClick={toggleSidebar}
          >
            <span className="mdi mdi-menu"></span>
          </button>

        </div>
      </nav>
    </>
  )
}

export default Header