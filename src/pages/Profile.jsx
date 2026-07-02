



import React, { useEffect, useState } from "react";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Profile() {

  const navigate = useNavigate();

 
  const [profile, setProfile] = useState({});

  useEffect(() => {
  const obj = {
    token: localStorage.getItem("token"),
  };

  axios
    .post("https://a2zithub.org/dairy/abi/user_profile", obj)
    .then((res) => {
      console.log(res.data);
      setProfile(res.data.data[0]);
    })
    .catch((err) => {
      console.log(err);
    });
}, []);

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 py-10">

        <h1 className="text-4xl font-bold text-center mb-8">
          My Profile
        </h1>

        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

          <div className="flex flex-col md:flex-row items-center gap-8">

            <img
          src="https://cdn-icons-png.flaticon.com/512/6997/6997662.png"
              alt="profile"
              className="w-36 h-36 rounded-full border-4 border-blue-500"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1">

              <div>
                <p className="text-gray-500">Name </p>
                <h2 className="text-xl font-bold">
              {profile.user_name}
              </h2>
              </div>

              <div>
                <p className="text-gray-500">Mobile </p>
                <h2 className="text-xl font-bold">
                  {profile.user_mobile}
                </h2>
              </div>

              <div>
                <p className="text-gray-500">Password </p>
                <h2 className="text-xl font-bold">
                  {/* {profile.user_password} */}  ********
                </h2>
              </div>

              <div>
                <p className="text-gray-500" >Email  </p>
                <h2 className="text-lg font-semibold">
                  gayatrichavan238@gmail.com
                  {profile.user_email}
                  
                </h2>
              </div>

            </div>

          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <Link to="/order_list">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
                My Orders
              </button>
            </Link>

           

            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg"
            >
              Logout
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Profile;




