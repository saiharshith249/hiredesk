import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

import {
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaBuilding,
  FaBriefcase,
  FaCheckCircle,
} from "react-icons/fa";

function JobDetails() {

  const { id } = useParams();

  const [job, setJob] = useState(null);

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {

    try {

      const token = localStorage.getItem("access");

      const res = await API.get(`jobs/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJob(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  const applyJob = async () => {

    try {

      const token = localStorage.getItem("access");

      await API.post(
        "applications/",
        {
          job: id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Application Submitted Successfully!");

    } catch (err) {

      alert("Already Applied or Failed");

    }

  };

  if (!job)
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          <h3>Loading...</h3>
        </div>
      </>
    );

  return (

    <>
      <Navbar />

      <div className="container mt-5">

        <div className="row">

          <div className="col-lg-8">

            <div className="card p-5">

              <span className="job-type mb-3">

                {job.job_type}

              </span>

              <h2 className="fw-bold">

                {job.title}

              </h2>

              <h5 className="job-company mt-2">

                <FaBuilding className="me-2"/>

                {job.company}

              </h5>

              <div className="row mt-4">

                <div className="col-md-4">

                  <p>

                    <FaMapMarkerAlt className="text-danger me-2"/>

                    {job.location}

                  </p>

                </div>

                <div className="col-md-4">

                  <p>

                    <FaMoneyBillWave className="text-success me-2"/>

                    ₹ {job.salary}

                  </p>

                </div>

                <div className="col-md-4">

                  <p>

                    <FaBriefcase className="text-primary me-2"/>

                    {job.job_type}

                  </p>

                </div>

              </div>

              <hr />

              <h4>Job Description</h4>

              <p className="text-secondary">

                {job.description}

              </p>

              <hr />

              <h4>Requirements</h4>

              <ul>

                <li><FaCheckCircle className="text-success me-2"/>Good Communication Skills</li>

                <li><FaCheckCircle className="text-success me-2"/>Knowledge of React / Django</li>

                <li><FaCheckCircle className="text-success me-2"/>Problem Solving Skills</li>

                <li><FaCheckCircle className="text-success me-2"/>Team Collaboration</li>

              </ul>

              <hr />

              <h4>Benefits</h4>

              <ul>

                <li>Flexible Working Hours</li>

                <li>Health Insurance</li>

                <li>Remote Work Opportunity</li>

                <li>Learning Budget</li>

              </ul>

            </div>

          </div>

          <div className="col-lg-4">

            <div className="card p-4 sticky-top" style={{top:"100px"}}>

              <h4>Job Overview</h4>

              <hr />

              <p>

                <strong>Company</strong>

                <br/>

                {job.company}

              </p>

              <p>

                <strong>Location</strong>

                <br/>

                {job.location}

              </p>

              <p>

                <strong>Salary</strong>

                <br/>

                ₹ {job.salary}

              </p>

              <p>

                <strong>Employment Type</strong>

                <br/>

                {job.job_type}

              </p>

              <button
                className="btn btn-success btn-lg mt-3"
                onClick={applyJob}
              >

                🚀 Apply Now

              </button>

            </div>

          </div>

        </div>

      </div>

    </>

  );

}

export default JobDetails;