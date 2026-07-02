import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import { FaShoppingBag, FaShippingFast, FaHeadset, FaShieldAlt } from "react-icons/fa";
function About() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 py-12">
        <div className="max-w-6xl mx-auto px-5">

          <div className="bg-white rounded-3xl shadow-2xl p-10">

            <h1 className="text-5xl font-bold text-center text-blue-600">
              About ShopEase
            </h1>

            <p className="text-center text-gray-600 mt-5 text-lg">
              Shop smarter with quality products, secure payments and fast delivery.
            </p>

            <div className="grid md:grid-cols-2 gap-10 mt-12 items-center">

              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
                className="rounded-2xl shadow-xl"
                alt=""
              />

              <div>
                <h2 className="text-3xl font-bold mb-5">
                  Why Choose ShopEase?
                </h2>

                <p className="text-gray-600 leading-8">
                  ShopEase is your one-stop destination for online shopping.
                  We provide premium quality products with affordable prices,
                  secure payments, fast delivery and excellent customer support.
                </p>

                <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full">
                  Explore Products
                </button>

              </div>

            </div>

            <div className="grid md:grid-cols-4 gap-6 mt-16">

              <div className="bg-blue-50 rounded-xl p-6 text-center hover:shadow-xl duration-300">
                <FaShoppingBag className="text-5xl text-blue-600 mx-auto mb-4"/>
                <h3 className="font-bold text-xl">1000+</h3>
                <p>Products</p>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 text-center hover:shadow-xl duration-300">
                <FaShippingFast className="text-5xl text-green-600 mx-auto mb-4"/>
                <h3 className="font-bold text-xl">Fast</h3>
                <p>Delivery</p>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 text-center hover:shadow-xl duration-300">
                <FaShieldAlt className="text-5xl text-purple-600 mx-auto mb-4"/>
                <h3 className="font-bold text-xl">100%</h3>
                <p>Secure Payment</p>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 text-center hover:shadow-xl duration-300">
                <FaHeadset className="text-5xl text-red-500 mx-auto mb-4"/>
                <h3 className="font-bold text-xl">24/7</h3>
                <p>Support</p>
              </div>

            </div>

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;