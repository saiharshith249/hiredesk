import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBriefcase,
  FaChartBar,
  FaClipboardList,
  FaUser,
  FaSignOutAlt,
  FaSearch,
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("access");

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light sticky-top">
      <div className="container">

        <Link className="navbar-brand" to="/">
          🚀 HireHub
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">

          <ul className="navbar-nav ms-4">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                <FaHome className="me-2" />
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/jobs">
                <FaBriefcase className="me-2" />
                Jobs
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                <FaChartBar className="me-2" />
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/applications">
                <FaClipboardList className="me-2" />
                Applications
              </Link>
            </li>

          </ul>

          <div className="ms-auto d-flex align-items-center">

            <div className="position-relative me-3">

              <FaSearch
                style={{
                  position: "absolute",
                  left: "15px",
                  top: "13px",
                  color: "#777",
                }}
              />

              <input
                className="form-control ps-5"
                placeholder="Search jobs..."
                style={{ width: "250px" }}
              />

            </div>

            {!token ? (
              <>
                <Link
                  className="btn btn-outline-primary me-2"
                  to="/login"
                >
                  <FaUser className="me-2" />
                  Login
                </Link>

                <Link
                  className="btn btn-primary"
                  to="/register"
                >
                  Register
                </Link>
              </>
            ) : (
              <button
                className="btn btn-danger"
                onClick={logout}
              >
                <FaSignOutAlt className="me-2" />
                Logout
              </button>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;