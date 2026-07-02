// import Footer from "../common/Footer"
// import Navbar from "../common/Navbar"
// import { useParams } from "react-router-dom"
// import axios from "axios";
// import { useEffect } from "react";




// function Order_det(){

// const {order_id} = useParams();

// useEffect(()=>{
// const obj = {
//     "token":localStorage.getItem ("token"),
//     "order_id":order_id
// }

//     axios.post("https://a2zithub.org/dairy/abi/order_det",obj).then((res)=>{
//         console.log("response",res.data)
//     })
// },[])

//     return(
//         <> 
//         <Navbar/>
//         <br/><br/>
//      <h1 className="text-4xl font-bold text-center mb-10">order detail </h1>
//         <br/><br/>
//         <Footer/>
//         </>
        
//     )
// }

// export default Order_det



import { useEffect, useState } from "react";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import { useParams } from "react-router-dom";
import axios from "axios";

function Order_det() {

  const { order_id } = useParams();

  const [products, setProducts] = useState([]);

  useEffect(() => {

    const obj = {
      token: localStorage.getItem("token"),
      order_id: order_id,
    };

    axios
      .post("https://a2zithub.org/dairy/abi/order_det", obj)
      .then((res) => {
        console.log("response", res.data);

        setProducts(res.data.order_products);
      })
      .catch((err) => {
        console.log(err);
      });

  }, [order_id]);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto py-10">

        <h1 className="text-4xl font-bold text-center mb-8">
          Order Details
        </h1>

        <div className="overflow-x-auto shadow-lg rounded-lg">

          <table className="w-full border-collapse">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="border p-3">Sr No</th>
                <th className="border p-3">Image</th>
                <th className="border p-3">Product</th>
                <th className="border p-3">Price</th>
                <th className="border p-3">Qty</th>
                <th className="border p-3">Total</th>
              </tr>

            </thead>

            <tbody>

              {products.map((val, index) => (

                <tr key={index} className="text-center hover:bg-gray-100">

                  <td className="border p-3">
                    {index + 1}
                  </td>

                  <td className="border p-3">
                    <img
                      src={val.product_img}
                      alt={val.product_name}
                      className="w-20 h-20 object-cover mx-auto rounded"
                    />
                  </td>

                  <td className="border p-3 font-semibold">
                    {val.product_name}
                  </td>

                  <td className="border p-3">
                    ₹ {val.price}
                  </td>

                  <td className="border p-3">
                    {val.qty}
                  </td>

                  <td className="border p-3 font-bold text-green-600">
                    ₹ {Number(val.price) * Number(val.qty)}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Order_det;