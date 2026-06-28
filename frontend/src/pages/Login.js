import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = async (e) => {
    e.preventDefault();

    try {

      const res = await API.post("token/", {
        username,
        password,
      });

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      alert("Login Successful!");

      navigate("/jobs");

    } catch (err) {

      alert("Invalid Username or Password");

    }
  };

  return (
    <>
      <Navbar />

      <div className="container">

        <div className="row justify-content-center">

          <div className="col-lg-5">

            <div className="card p-5 mt-5">

              <div className="text-center mb-4">

                <h2 className="fw-bold">
                  Welcome Back 👋
                </h2>

                <p className="text-secondary">
                  Login to continue
                </p>

              </div>

              <form onSubmit={loginUser}>

                <div className="mb-3">

                  <label className="form-label">
                    <FaEnvelope className="me-2"/>
                    Username
                  </label>

                  <input
                    className="form-control"
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                    required
                  />

                </div>

                <div className="mb-4">

                  <label className="form-label">
                    <FaLock className="me-2"/>
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    required
                  />

                </div>

                <button
                  className="btn btn-primary w-100 btn-lg"
                >

                  <FaSignInAlt className="me-2"/>

                  Login

                </button>

              </form>

              <div className="text-center mt-4">

                Don't have an account?

                <Link
                  to="/register"
                  className="ms-2"
                >
                  Register
                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>
  );

}

export default Login;