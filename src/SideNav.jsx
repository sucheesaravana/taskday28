import React from "react";
import { Link } from "react-router-dom";

function SideNav() {
  return (
    <div>
      {/* 4 & 10: Link with text */}
      <Link to="/dashboard">Go to Dashboard</Link>
    </div>
  );
}

export default SideNav;