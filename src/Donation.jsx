import React, { useContext } from 'react';
import useAxios from './UseAxios';
import { AuthContext } from './Firebase/AuthProvider';
import { useNavigate } from 'react-router';

const Donation = () => {

    const axiosInstance = useAxios();
    const {user} = useContext(AuthContext)
    const navigate= useNavigate()

    const handleChackout = (e) => {
        e.preventDefault();
        const donateAmount = e.target.donateAmount.value;
        const donorEmail= user?.email;
        const donorName= user?.name;

        const fromData= {
            donateAmount,
            donorEmail,
            donorName,
        }

        axiosInstance.post('/create-payment-checkout', fromData )
            .then(res => {
                console.log(res.data);
                window.location.href= res.data.url
            })
        alert("clicked")
    }



    return (
        <div>
            <div>
                <form onSubmit={handleChackout}>
                    <input
                        name="donateAmount"
                        type="number"
                        placeholder="Your Amount"
                        className="input"
                        required
                    />
                    <button type="submit" className="btn btn-primary">
                        Donate
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Donation;