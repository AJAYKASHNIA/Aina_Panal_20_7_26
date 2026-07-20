 import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function RoleProtected({ children, allowedRole }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" />;
  }

  let decoded = null;

  try {
    decoded = jwtDecode(token);
    //console.log("Decoded Token:", decoded);
  } catch (error) {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    return <Navigate to="/" />;
  }

  // ✅ SAFE ROLE EXTRACTION
  const role =
    decoded?.role ||
    decoded?.Role ||
    decoded?.[
      "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
    ];

  //console.log("Extracted Role:", role);
  //console.log("Allowed Role:", allowedRole);

  // ❌ agar role hi nahi mila
  if (!role) {
    localStorage.removeItem("role");
    return <Navigate to="/" />;
  }

  // ❌ mismatch case (case insensitive fix)
  if (role.toLowerCase() !== allowedRole.toLowerCase()) {
    return <Navigate to="/" />;
  }

  return children;
}

export default RoleProtected;