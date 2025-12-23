import React, { useContext } from 'react';
import useAxios from './UseAxios';
import { AuthContext } from './Firebase/AuthProvider';
import { useNavigate } from 'react-router';

const Donation = () => {

    const axiosInstance = useAxios();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChackout = (e) => {
        e.preventDefault();

        const donateAmount = e.target.donateAmount.value;
        const donorEmail = user?.email;
        const donorName = user?.displayName || user?.name;

        const fromData = {
            donateAmount,
            donorEmail,
            donorName,
        };

        axiosInstance.post('/create-payment-checkout', fromData)
            .then(res => {
                window.location.href = res.data.url;
            });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-red-50 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">

            
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-red-600">
                        ❤️ Blood Donation
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                        Your donation can save a life
                    </p>
                </div>

                
                <div className="bg-red-100 rounded-lg p-3 mb-4">
                    <p className="text-sm text-gray-700">
                        <span className="font-semibold">Donor:</span> {user?.displayName || "Anonymous"}
                    </p>
                    <p className="text-sm text-gray-700">
                        <span className="font-semibold">Email:</span> {user?.email}
                    </p>
                </div>

            
                <form onSubmit={handleChackout} className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Donation Amount (BDT)
                        </label>
                        <input
                            name="donateAmount"
                            type="number"
                            placeholder="Enter amount"
                            className="w-full input input-bordered focus:border-red-500"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full btn bg-red-600 hover:bg-red-700 text-white font-semibold"
                    >
                        Proceed to Donate
                    </button>

                </form>

    
                <p className="text-xs text-center text-gray-400 mt-5">
                    Secure payment · Trusted donation platform
                </p>
            </div>
        </div>
    );
};

export default Donation;
