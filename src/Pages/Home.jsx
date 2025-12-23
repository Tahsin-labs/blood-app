import React from "react";
import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full">

      
      <section className="bg-gradient-to-r from-red-600 to-red-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Donate Blood, Save Lives ❤️
          </h1>
          <p className="text-lg max-w-2xl mb-8">
            Join our blood donation community and help patients in need.
            Your single donation can save up to three lives.
          </p>

          <div className="flex gap-4 flex-wrap justify-center">
            <button
              onClick={() => navigate("/register")}
              className="btn bg-white text-red-600 hover:bg-gray-100 font-semibold px-6"
            >
              Join as a Donor
            </button>

            <button
              onClick={() => navigate("/search")}
              className="btn border border-white text-white hover:bg-white hover:text-red-600 font-semibold px-6"
            >
              Search Donors
            </button>
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Why Donate Blood?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl mb-4">🩸</div>
              <h3 className="text-xl font-semibold mb-2">
                Save Lives
              </h3>
              <p className="text-gray-600">
                Every blood donation can help accident victims, cancer patients,
                and people undergoing surgery.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-semibold mb-2">
                Trusted Donor Network
              </h3>
              <p className="text-gray-600">
                Search verified donors by blood group and location quickly and safely.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="text-xl font-semibold mb-2">
                Fast Emergency Support
              </h3>
              <p className="text-gray-600">
                Find donors instantly during emergencies when every second matters.
              </p>
            </div>

          </div>
        </div>
      </section>

      
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">

          
          <div>
            <h2 className="text-3xl font-bold mb-4 text-gray-800">
              Contact Us
            </h2>
            <p className="text-gray-600 mb-6">
              Have questions or need urgent help? Reach out to us anytime.
            </p>

            <p className="text-lg font-semibold text-gray-800">
              📞 Contact Number:
            </p>
            <p className="text-xl text-red-600 font-bold mb-4">
              +8801634904690
            </p>

            <p className="text-gray-600">
              📍 Available 24/7 for emergency blood requests.
            </p>
          </div>

          
          <div className="bg-gray-50 p-6 rounded-xl shadow-md">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message
                </label>
                <textarea
                  placeholder="Write your message"
                  className="textarea textarea-bordered w-full"
                  rows="4"
                  required
                ></textarea>
              </div>

              <button className="btn bg-red-600 hover:bg-red-700 text-white w-full">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
