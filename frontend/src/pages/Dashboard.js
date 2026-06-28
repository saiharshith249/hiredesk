import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import {
  FaBriefcase,
  FaBuilding,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaTrash,
  FaPlusCircle,
  FaChartLine,
  FaUsers,
  FaSyncAlt,
} from "react-icons/fa";

function Dashboard() {

  const [jobs, setJobs] = useState([]);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [jobType, setJobType] = useState("Full Time");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {

      const token = localStorage.getItem("access");

      const res = await API.get("jobs/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  const createJob = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("access");

      await API.post(
        "jobs/",
        {
          title,
          company,
          location,
          salary,
          job_type: jobType,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Job Posted Successfully");

      setTitle("");
      setCompany("");
      setLocation("");
      setSalary("");
      setDescription("");
      setJobType("Full Time");

      fetchJobs();

    } catch (err) {

      alert("Failed");

    }

  };

  const deleteJob = async (id) => {

    if (!window.confirm("Delete this job?")) return;

    try {

      const token = localStorage.getItem("access");

      await API.delete(`jobs/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchJobs();

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <>

      <Navbar />

      <div className="container mt-5 fade-up">

        <div className="card p-5 mb-5">

          <div className="row align-items-center">

            <div className="col-lg-8">

              <h2 className="fw-bold">

                Welcome Employer 👋

              </h2>

              <p className="text-secondary">

                Manage jobs, monitor openings and recruit talented candidates.

              </p>

            </div>

            <div className="col-lg-4 text-end">

              <button
                className="btn btn-primary"
                onClick={fetchJobs}
              >

                <FaSyncAlt className="me-2" />

                Refresh

              </button>

            </div>

          </div>

        </div>

        {/* Analytics */}

        <div className="row mb-5">

          <div className="col-lg-3 col-md-6 mb-4">

            <div className="card stat-card">

              <FaBriefcase
                size={45}
                color="#2563eb"
              />

              <h2>{jobs.length}</h2>

              <p>Total Jobs</p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6 mb-4">

            <div className="card stat-card">

              <FaUsers
                size={45}
                color="#16a34a"
              />

              <h2>125</h2>

              <p>Applicants</p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6 mb-4">

            <div className="card stat-card">

              <FaChartLine
                size={45}
                color="#f59e0b"
              />

              <h2>98%</h2>

              <p>Hiring Rate</p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6 mb-4">

            <div className="card stat-card">

              <FaBuilding
                size={45}
                color="#dc2626"
              />

              <h2>1</h2>

              <p>Your Company</p>

            </div>

          </div>

        </div>

        {/* Post Job */}

        <div className="card p-5 mb-5">

          <h3 className="mb-4">

            <FaPlusCircle className="me-2 text-primary" />

            Post New Job

          </h3>

          <form onSubmit={createJob}>

            <div className="row">

              <div className="col-md-6 mb-3">

                <input
                  className="form-control"
                  placeholder="Job Title"
                  value={title}
                  onChange={(e)=>setTitle(e.target.value)}
                  required
                />

              </div>

              <div className="col-md-6 mb-3">

                <input
                  className="form-control"
                  placeholder="Company"
                  value={company}
                  onChange={(e)=>setCompany(e.target.value)}
                  required
                />

              </div>

              <div className="col-md-6 mb-3">

                <input
                  className="form-control"
                  placeholder="Location"
                  value={location}
                  onChange={(e)=>setLocation(e.target.value)}
                  required
                />

              </div>

              <div className="col-md-6 mb-3">

                <input
                  className="form-control"
                  placeholder="Salary"
                  value={salary}
                  onChange={(e)=>setSalary(e.target.value)}
                  required
                />

              </div>

              <div className="col-md-6 mb-3">

                <select
                  className="form-select"
                  value={jobType}
                  onChange={(e)=>setJobType(e.target.value)}
                >

                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Internship</option>
                  <option>Remote</option>

                </select>

              </div>

              <div className="col-12 mb-3">

                <textarea
                  rows="5"
                  className="form-control"
                  placeholder="Job Description"
                  value={description}
                  onChange={(e)=>setDescription(e.target.value)}
                />

              </div>

              <div className="col-12">

                <button className="btn btn-primary btn-lg">

                  <FaPlusCircle className="me-2"/>

                  Post Job

                </button>

              </div>

            </div>

          </form>

        </div>

        <h3 className="fw-bold mb-4">

          Recent Jobs

        </h3>

        <div className="row">
                      {jobs.length === 0 ? (

            <div className="col-12">

              <div className="card p-5 text-center">

                <FaBriefcase
                  size={60}
                  color="#2563eb"
                  className="mb-3"
                />

                <h3>No Jobs Posted Yet</h3>

                <p className="text-secondary">
                  Create your first job posting to start hiring.
                </p>

              </div>

            </div>

          ) : (

            jobs.map((job) => (

              <div
                className="col-lg-6 mb-4"
                key={job.id}
              >

                <div className="card p-4 h-100">

                  <div className="d-flex justify-content-between">

                    <span className="job-type">
                      {job.job_type}
                    </span>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteJob(job.id)}
                    >
                      <FaTrash />
                    </button>

                  </div>

                  <h3 className="mt-3">

                    {job.title}

                  </h3>

                  <h5 className="job-company">

                    <FaBuilding className="me-2" />

                    {job.company}

                  </h5>

                  <hr />

                  <div className="row">

                    <div className="col-md-6">

                      <p>

                        <FaMapMarkerAlt className="me-2 text-danger"/>

                        {job.location}

                      </p>

                    </div>

                    <div className="col-md-6">

                      <p>

                        <FaMoneyBillWave className="me-2 text-success"/>

                        ₹ {job.salary}

                      </p>

                    </div>

                  </div>

                  <p className="text-secondary mt-3">

                    {

                      job.description.length > 140

                      ?

                      job.description.substring(0,140)+"..."

                      :

                      job.description

                    }

                  </p>

                  <div className="mt-auto">

                    <button className="btn btn-outline-primary w-100">

                      View Applicants

                    </button>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </>

  );

}

export default Dashboard;