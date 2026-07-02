import React, { useEffect, useState } from "react";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import axios from "axios";
import { RiEyeLine } from "@remixicon/react";
import { Link } from "react-router-dom";



function Order_list() {
  const [orderinfo, setOrderinfo] = useState([]);

  useEffect(() => {
    const obj = { token: localStorage.getItem("token"),
    };

    axios .post("https://a2zithub.org/dairy/abi/order_list", obj).then((res) => {
        console.log(res.data.order_det);
        setOrderinfo(res.data.order_det);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 py-10 px-5">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          My Orders
        </h1>

        {orderinfo.length === 0 ? (
          <div className="bg-white shadow-lg rounded-xl p-10 text-center">
            <h2 className="text-2xl font-semibold text-gray-500">
              No Orders Found
            </h2>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white shadow-xl rounded-xl">
            <table className="w-full border-collapse">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-4 border">Sr No</th>
                  <th className="p-4 border">Order Date</th>
                  <th className="p-4 border">Payment Type</th>
                  <th className="p-4 border">Total Amount</th>
                  <th className="p-4 border">Order Address</th>
                  <th className="p-4 border">Action</th>
                </tr>
              </thead>

              <tbody>
                {orderinfo.map((val, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-100 border-b transition"
                  >
                    <td className="p-4 border text-center">
                      {index + 1}
                    </td>

                    <td className="p-4 border text-center">
                      {val.entry_date}
                    </td>

                    <td className="p-4 border text-center">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold text-sm">
                        {val.payment_type}
                      </span>
                    </td>

                    <td className="p-4 border text-center font-bold text-blue-700">
                      ₹ {val.ttl_amount}
                    </td>

                    <td className="p-4 border text-sm">
                      {val.area}, {val.city},
                      <br />
                      {val.district}, {val.state},
                      <br />
                      {val.country} - {val.pincode}
                    </td>

                    <td className="p-4 border text-center">
                      <div className="flex justify-center gap-2">
                        <Link to={`/order_det/${val.product_order_id}`}>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg pointer-cursor">
                          <RiEyeLine />
                        </button>
                        </Link>

                       
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Order_list;