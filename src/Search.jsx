import React, { useEffect, useState } from "react";
import axios from "axios";
import useAxios from "./UseAxios";

const Search = () => {
  const [upazilas, setUpazilas] = useState([]);
  const [district, setDistrict] = useState([]);

  const [upazilasOk, setUpazilasOk] = useState("");
  const [districtOk, setDistrictOk] = useState("");
  const [blood, setBlood] = useState("");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const axiosInstance = useAxios();

  useEffect(() => {
    axios.get("/upazilas.json").then((res) => setUpazilas(res.data.upazilas));
    axios.get("/District.json").then((res) => setDistrict(res.data.districts));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    setResults([]); // Clear previous results

    axiosInstance
      .get("/search-request", {
        params: {
          bloodGroup: blood,
          district: districtOk,
          upazila: upazilasOk,
        },
      })
      .then((res) => {
        setResults(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="p-4 min-h-screen bg-gray-50">
      
      <h1 className="text-3xl font-bold text-red-600 text-center mb-6">
        Blood Donor Search
      </h1>
      <p className="text-center text-gray-700 mb-6">
        Select your criteria to find available blood donors. Every donation can save a life.
      </p>

      
      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row gap-3 items-center justify-center mb-6"
      >
        <select
          value={blood}
          onChange={(e) => setBlood(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full md:w-40 focus:outline-none focus:ring-2 focus:ring-red-400"
          required
        >
          <option value="" disabled>
            Select Blood Group
          </option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>AB+</option>
          <option>AB-</option>
          <option>O+</option>
          <option>O-</option>
        </select>

        <select
          value={districtOk}
          onChange={(e) => setDistrictOk(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full md:w-40 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          <option value="" disabled>
            Select District
          </option>
          {district.map((d, i) => (
            <option key={i} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>

        <select
          value={upazilasOk}
          onChange={(e) => setUpazilasOk(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full md:w-40 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          <option value="" disabled>
            Select Upazila
          </option>
          {upazilas.map((u, i) => (
            <option key={i} value={u.name}>
              {u.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold w-full md:w-auto transition"
        >
          Search
        </button>
      </form>

      
      {loading && (
        <p className="text-center text-gray-600 mb-4">Searching for donors...</p>
      )}

      
      <div className="grid md:grid-cols-3 gap-6">
        {!loading && results.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">
            No donors found for the selected criteria. Please try different options.
          </p>
        )}

        {results.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl shadow-lg p-5 border-t-4 border-red-600 hover:scale-105 transition transform"
          >
            <h2 className="text-xl font-bold text-red-600 mb-2">
              Blood Group: {item.bloodGroup}
            </h2>
            <p>
              <span className="font-semibold">Patient:</span> {item.recipientName}
            </p>
            <p>
              <span className="font-semibold">District:</span> {item.district}
            </p>
            <p>
              <span className="font-semibold">Upazila:</span> {item.upazila}
            </p>
            <p>
              <span className="font-semibold">Hospital:</span> {item.hospitalName}
            </p>
            <p>
              <span className="font-semibold">Address:</span> {item.address}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;
