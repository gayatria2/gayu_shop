import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-cyan-100 to-blue-100 py-12">

        <div className="max-w-6xl mx-auto px-5">

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

            <div className="grid md:grid-cols-2">

              <div className="bg-blue-600 text-white p-10">

                <h1 className="text-4xl font-bold mb-8">
                  Contact Us
                </h1>

                <div className="space-y-8">

                  <div className="flex items-center gap-4">
                    <FaMapMarkerAlt className="text-3xl"/>
                    <div>
                      <h3 className="font-bold">Address</h3>
                      <p>Ahilyanagar, Maharashtra</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <FaPhoneAlt className="text-3xl"/>
                    <div>
                      <h3 className="font-bold">Phone</h3>
                      <p>8668573584</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <FaEnvelope className="text-3xl"/>
                    <div>
                      <h3 className="font-bold">Email</h3>
                      <p>gayatrichavan238@gmail.com</p>
                    </div>
                  </div>

                </div>

              </div>

              <div className="p-10">

                <h2 className="text-3xl font-bold mb-8">
                  Send Message
                </h2>

                <form className="space-y-5">

                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                  <textarea
                    rows="5"
                    placeholder="Your Message"
                    className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  ></textarea>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
                    Send Message
                  </button>

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Contact;