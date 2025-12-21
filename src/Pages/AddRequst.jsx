import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Firebase/AuthProvider';
import axios, { Axios } from 'axios';
import useAxios from '../UseAxios';
import useAxiosSecure from '../AxiousSecure';


const AddRequst = () => {

    const { user } = useContext(AuthContext)
    const [upazilas, setUpazilas] = useState([])
    const [upazilasOk, setUpazilasOk] = useState("")
    const [district, setDistrict] = useState([])
    const [districtOk, setDistrictOk] = useState("")
    
    // const axiosInstance = useAxios();
    const axiosSecure = useAxiosSecure()


    useEffect(() => {
        axios.get('/public/upazilas.json')
            .then(res => {
                setUpazilas(res.data.upazilas)

            })
        axios.get('/public/District.json')
            .then(res => {
                setDistrict(res.data.districts)
            })



    }, [])


    const handleRequst = (e) => {
        e.preventDefault();

        const from = e.target

        const name = from.name.value;
        const email = from.email.value;
        const recipientName = from.recipientName.value;
        const bloodGroup = from.bloodGroup.value;
        const district = from.district.value;
        const upazilas = from.upazilas.value;
        const hospitalName = from.hospitalName.value;
        const fullAddress = from.fullAddress.value;
        const donationDate = from.donationDate.value;
        const donationTime = from.donationTime.value;
        const requestMessage = from.requestMessage.value;



        const fromData = {
            name,
            email,
            recipientName,
            bloodGroup,
            district,
            upazilas,
            hospitalName,
            fullAddress,
            donationDate,
            donationTime,
            requestMessage,
            donation_status:'pending',
        }

        console.log(district)

//   axios.post('http://localhost:5000/users', fromData)

       axiosSecure.post('/request',fromData)
      .then(res=>{
        alert(res.data.insertedId)
      })
      .catch(err=>console.log(err))

      console.log(fromData)

    }










    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-center text-red-600">
                Create Donation Request
            </h2>

            <form onSubmit={handleRequst } className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Requester Name */}
                <div>
                    <label className="label">Requester Name</label>
                    <input
                        name="name"
                        type="text"
                        readOnly
                        value={user?.displayName || ""}
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Requester Email */}
                <div>
                    <label className="label">Requester Email</label>
                    <input
                        name='email'
                        type="email"
                        readOnly
                        value={user?.email || ""}
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Recipient Name */}
                <div>
                    <label className="label">Recipient Name</label>
                    <input
                        type="text"
                        name="recipientName"
                        required
                        className="input input-bordered w-full"
                    />
                </div>

                {/* District */}
                <select value={districtOk} onChange={(e) => setDistrictOk(e.target.value)} name='district' defaultValue="Couch Role" className="select w-full mt-6" >

                    <option value="" disabled selected>Select District</option>

                    {
                        district.map(d => <option value={d?.name}> {d?.name}</option>)
                    }

                </select>

                {/* Upazila */}
                <div>
                    <label className="label">Recipient Upazila</label>

                    <select value={upazilasOk} onChange={(e) => setUpazilasOk(e.target.value)} name='upazilas' defaultValue="Couch Role" className="select w-full" >

                        <option value="" disabled selected>Select Upazila</option>

                        {
                            upazilas.map(u => <option value={u?.name}> {u?.name}</option>)
                        }

                    </select>
                </div>

                {/* Hospital Name */}
                <div>
                    <label className="label">Hospital Name</label>
                    <input
                        type="text"
                        name="hospitalName"
                        placeholder="Dhaka Medical College Hospital"
                        required
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Full Address */}
                <div className="md:col-span-2">
                    <label className="label">Full Address Line</label>
                    <input
                        type="text"
                        name="fullAddress"
                        placeholder="Zahir Raihan Rd, Dhaka"
                        required
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Blood Group */}
                <div>
                    <label className="label">Blood Group</label>
                    <select name="bloodGroup" className="select select-bordered w-full" required>
                        <option value="">Select Blood Group</option>
                        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bg => (
                            <option key={bg} value={bg}>{bg}</option>
                        ))}
                    </select>
                </div>

                {/* Donation Date */}
                <div>
                    <label className="label">Donation Date</label>
                    <input
                        type="date"
                        name="donationDate"
                        required
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Donation Time */}
                <div>
                    <label className="label">Donation Time</label>
                    <input
                        type="time"
                        name="donationTime"
                        required
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Request Message */}
                <div className="md:col-span-2">
                    <label className="label">Request Message</label>
                    <textarea
                        name="requestMessage"
                        rows="4"
                        placeholder="Write in detail why blood is needed..."
                        required
                        className="textarea textarea-bordered w-full"
                    />
                </div>

                {/* Submit Button */}
                <div className="md:col-span-2">
                    <button type="submit" className="btn btn-error w-full text-white">
                        Request Blood Donation
                    </button>
                </div>

            </form>
        </div>
    );
};

export default AddRequst;