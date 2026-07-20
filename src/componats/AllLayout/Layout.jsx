 import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import Footer from './Footer'

function Layout({ role }) {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="container-scroller">

      {/* HEADER */}
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="page-body-wrapper" style={{ display: "flex" }}>

        {/* SIDEBAR */}
        <Sidebar
          role={role}
          open={sidebarOpen}
          setOpen={setSidebarOpen}
        />

        {/* MAIN CONTENT */}
        <div className="main-panel" style={{ width: "100%" }}>

          <div style={{ width: "100%", padding: "20px" }}>
            <Outlet />
          </div>

          <Footer />

        </div>

      </div>

    </div>
  )
}

export default Layout