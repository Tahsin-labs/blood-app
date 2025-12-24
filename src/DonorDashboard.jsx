import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "./Firebase/AuthProvider";
import useAxios from "./UseAxios";
import { Link, useNavigate } from "react-router-dom";

const DonorDashboard = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxios();
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load recent 3 donation requests
  useEffect(() => {
    axiosSecure
      .get("/donation-requests/recent")
      .then((res) => {
        setRequests(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Update status
  const handleStatus = async (id, status) => {
    try {
      await axiosSecure.patch(`/donation-requests/${id}/status`, { status });
      const updated = requests.map((r) =>
        r._id === id ? { ...r, status } : r
      );
      setRequests(updated);
    } catch (err) {
      console.error(err);
    }
  };

  // Delete request
  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete?");
    if (!confirm) return;
    try {
      await axiosSecure.delete(`/donation-requests/${id}`);
      setRequests(requests.filter((r) => r._id !== id));
    } catch (err) {
      console.error(err);
       console.log(requests);
        console.log(requests.length)
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      
      {/* Welcome message */}
      <h2 className="text-2xl font-bold mb-6">
        Welcome, <span className="text-red-600">{user?.displayName}</span> ❤️
      </h2>

      {/* No requests message */}
      {requests.length === 0 && (
        <p className="text-gray-500">
          You have not created any donation request yet.
          
        </p>
      
        
      )}


      {/* Recent requests table */}
      {requests.length > 0 && (
        <>
          <h3 className="text-xl font-semibold mb-4">
            Recent Donation Requests
          </h3>

          <div className="overflow-x-auto">
            <table className="table w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th>Recipient</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Blood</th>
                  <th>Status</th>
                  <th>Donor</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  
                  <tr key={req._id}>
                    <td>{req.recipientName}</td>
                    <td>
                      {req.district}, {req.upazilas}
                    </td>
                    
                    <td>{req.date}</td>
                    <td>{req.time}</td>
                    <td>{req.bloodGroup}</td>
                    <td className="capitalize">{req.status}</td>
                    <td>
                      {req.status === "inprogress" ? (
                        <>
                          <p>{req.donorName}</p>
                          <p className="text-sm text-gray-500">{req.donorEmail}</p>
                        </>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="space-x-2">
                      <Link
                        to={`/dashboard/request/${req._id}`}
                        className="btn btn-xs bg-blue-500 text-white"
                      >
                        View
                      </Link>

                      <button
                        onClick={() => navigate(`/dashboard/edit/${req._id}`)}
                        className="btn btn-xs bg-yellow-500 text-white"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(req._id)}
                        className="btn btn-xs bg-red-500 text-white"
                      >
                        Delete
                      </button>

                      {req.status === "inprogress" && (
                        <>
                          <button
                            onClick={() => handleStatus(req._id, "done")}
                            className="btn btn-xs bg-green-600 text-white"
                          >
                            Done
                          </button>
                          <button
                            onClick={() => handleStatus(req._id, "canceled")}
                            className="btn btn-xs bg-gray-600 text-white"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

      
          <div className="mt-6">
            <Link
              to="/dashbord/myRequest"
              className="btn bg-red-600 text-white"
            >
              View My All Request
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default DonorDashboard;
