import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import {
  FaBriefcase,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
} from "react-icons/fa";

function Applications() {

  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {

    try {

      const token = localStorage.getItem("access");

      const res = await API.get("applications/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setApplications(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  const getBadge = (status) => {

    if (status === "Selected")
      return (
        <span className="badge bg-success">
          <FaCheckCircle className="me-2" />
          Selected
        </span>
      );

    if (status === "Rejected")
      return (
        <span className="badge bg-danger">
          <FaTimesCircle className="me-2" />
          Rejected
        </span>
      );

    return (
      <span className="badge bg-warning text-dark">
        <FaClock className="me-2" />
        Pending
      </span>
    );

  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="fw-bold">
            My Applications
          </h2>

          <span className="badge bg-primary fs-6">
            {applications.length} Applications
          </span>

        </div>

        <div className="row">

          {applications.length === 0 ? (

            <div className="col-12">

              <div className="card p-5 text-center">

                <FaBriefcase
                  size={60}
                  className="text-primary mb-3"
                />

                <h3>No Applications Yet</h3>

                <p className="text-secondary">
                  Apply for jobs to see them here.
                </p>

              </div>

            </div>

          ) : (

            applications.map((app) => (

              <div
                className="col-lg-6 mb-4"
                key={app.id}
              >

                <div className="card p-4 h-100">

                  <div className="d-flex justify-content-between">

                    <h4>

                      <FaBriefcase className="me-2 text-primary"/>

                      Application #{app.id}

                    </h4>

                    {getBadge(app.status)}

                  </div>

                  <hr />

                  <p>

                    <strong>Job ID</strong>

                    <br/>

                    {app.job}

                  </p>

                  <p>

                    <strong>Applied On</strong>

                    <br/>

                    {app.applied_at}

                  </p>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </>
  );
}

export default Applications;