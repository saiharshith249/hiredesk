import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaUserPlus,
} from "react-icons/fa";

function Register() {

  const navigate = useNavigate();

  const [username,setUsername]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const registerUser=async(e)=>{

    e.preventDefault();

    try{

      await API.post("register/",{

        username,
        email,
        password

      });

      alert("🎉 Registration Successful");

      navigate("/login");

    }

    catch(err){

      console.log(err);

      alert("Registration Failed");

    }

  }

  return(

    <>

      <Navbar/>

      <div className="container">

        <div className="row justify-content-center">

          <div className="col-lg-6">

            <div className="card p-5 mt-5">

              <div className="text-center mb-4">

                <h2 className="fw-bold">

                  Create Account 🚀

                </h2>

                <p className="text-secondary">

                  Join HireHub and find your dream job.

                </p>

              </div>

              <form onSubmit={registerUser}>

                <div className="mb-3">

                  <label className="form-label">

                    <FaUser className="me-2"/>

                    Username

                  </label>

                  <input

                    className="form-control"

                    value={username}

                    onChange={(e)=>setUsername(e.target.value)}

                    required

                  />

                </div>

                <div className="mb-3">

                  <label className="form-label">

                    <FaEnvelope className="me-2"/>

                    Email

                  </label>

                  <input

                    type="email"

                    className="form-control"

                    value={email}

                    onChange={(e)=>setEmail(e.target.value)}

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

                  className="btn btn-primary btn-lg w-100"

                >

                  <FaUserPlus className="me-2"/>

                  Create Account

                </button>

              </form>

              <div className="text-center mt-4">

                Already have an account?

                <Link

                  to="/login"

                  className="ms-2"

                >

                  Login

                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>

  )

}

export default Register;