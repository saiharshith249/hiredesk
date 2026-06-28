import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaBriefcase,
  FaBuilding,
  FaUsers,
  FaLaptopCode,
  FaHospital,
  FaUniversity,
  FaCar,
} from "react-icons/fa";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6 fade-up">

              <h1>
                Find Your <span style={{ color: "#ffd54f" }}>Dream Job</span>
              </h1>

              <p className="mt-4">
                Discover thousands of verified jobs from India's top companies.
                Apply in one click and start your career today.
              </p>

              <div className="mt-4">

                <Link
                  to="/jobs"
                  className="btn btn-light btn-lg me-3"
                >
                  Browse Jobs
                </Link>

                <Link
                  to="/register"
                  className="btn btn-outline-light btn-lg"
                >
                  Register
                </Link>

              </div>

            </div>

            <div className="col-lg-6 text-center fade-up">

              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                className="img-fluid"
                style={{ maxHeight: "420px" }}
                alt="Hero"
              />

            </div>

          </div>

        </div>

      </section>

      {/* Search */}

      <div className="container">

        <div className="search-box">

          <div className="row">

            <div className="col-md-5">

              <input
                className="form-control"
                placeholder="Job Title"
              />

            </div>

            <div className="col-md-4">

              <input
                className="form-control"
                placeholder="Location"
              />

            </div>

            <div className="col-md-3">

              <button className="btn btn-primary w-100">

                <FaSearch className="me-2"/>

                Search Jobs

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Categories */}

      <div className="container mt-5">

        <h2 className="mb-4 fw-bold">
          Popular Categories
        </h2>

        <div className="row">

          {[
            {icon:<FaLaptopCode size={35}/>,title:"IT Jobs"},
            {icon:<FaHospital size={35}/>,title:"Healthcare"},
            {icon:<FaUniversity size={35}/>,title:"Banking"},
            {icon:<FaCar size={35}/>,title:"Driver"},
            {icon:<FaBriefcase size={35}/>,title:"Marketing"},
            {icon:<FaBuilding size={35}/>,title:"Construction"},
          ].map((item,index)=>(

            <div className="col-lg-2 col-md-4 mb-4" key={index}>

              <div className="card text-center p-4">

                <div className="text-primary mb-3">

                  {item.icon}

                </div>

                <h6>{item.title}</h6>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Statistics */}

      <div className="container mt-5">

        <div className="row">

          <div className="col-md-3">

            <div className="card stat-card">

              <FaBriefcase
                size={45}
                color="#2563eb"
              />

              <h2>2500+</h2>

              <p>Jobs Posted</p>

            </div>

          </div>

          <div className="col-md-3">

            <div className="card stat-card">

              <FaBuilding
                size={45}
                color="#16a34a"
              />

              <h2>350+</h2>

              <p>Companies</p>

            </div>

          </div>

          <div className="col-md-3">

            <div className="card stat-card">

              <FaUsers
                size={45}
                color="#dc2626"
              />

              <h2>12000+</h2>

              <p>Candidates</p>

            </div>

          </div>

          <div className="col-md-3">

            <div className="card stat-card">

              ⭐

              <h2>98%</h2>

              <p>Success Rate</p>

            </div>

          </div>

        </div>

      </div>

      {/* Companies */}

      <div className="container mt-5">

        <h2 className="fw-bold mb-4">
          Top Companies
        </h2>

        <div className="row">

          {[
            "Google",
            "Microsoft",
            "Amazon",
            "Infosys",
            "TCS",
            "Wipro",
            "Accenture",
            "IBM"
          ].map((company,index)=>(

            <div className="col-lg-3 col-md-4 mb-4" key={index}>

              <div className="card p-4 text-center">

                <h5>{company}</h5>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Footer */}

      <footer>

        <div className="container text-center">

          <h3>🚀 HireHub</h3>

          <p>
            India's Modern Job Portal
          </p>

          <small>

            © 2026 HireHub. All Rights Reserved.

          </small>

        </div>

      </footer>

    </>
  );
}

export default Home;