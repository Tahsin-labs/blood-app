import React, { use, useEffect, useState } from 'react';
import { AuthContext } from './Firebase/AuthProvider';
import axios from 'axios';
import useAxios from './UseAxios';

const Search = () => {


    const { creatUser, setUser, updateUser, handleGoogleIn } = use(AuthContext);
    const [passError, setPassError] = useState("");
    const [upazilas, setUpazilas] = useState([])
    const [upazilasOk, setUpazilasOk] = useState("")
    const [district, setDistrict] = useState([])
    const [districtOk, setDistrictOk] = useState("")

    const [blood, setBlood] = useState("");
    const axiosInstance = useAxios()


    // const navigate = useNavigate();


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



    // const handleSearch = (e) => {
    //     e.preventDefault();
    //     const bloodGroup = e.target.blood.value;
    //     axiosInstance.get(`/search-request?bloodGroup=${bloodGroup}&district=${district}&upazilas${upazilas}`)
    //         .then(res => {
    //             console.log(res.data)
    //         })


    // }

    const handleSearch = (e) => {
        e.preventDefault();

        axiosInstance
            .get(
                `/search-request?bloodGroup=${blood}&district=${districtOk}&upazila=${upazilasOk}`
            )
            .then((res) => {
                console.log("SEARCH RESULT:", res.data);
            })
            .catch((err) => {
                console.error(err);
            });
    };









    return (
        <div >
            <form onSubmit={handleSearch} className='fieldset flex'>

                <select
                    name="blood"
                    value={blood}
                    onChange={(e) => setBlood(e.target.value)}
                    className="select  bg-white/100 text-black"
                    required
                >
                    <option value="" disabled>
                        Select blood group
                    </option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                </select>



                <select value={districtOk} onChange={(e) => setDistrictOk(e.target.value)} name='district' defaultValue="Couch Role" className="select" >

                    <option value="" disabled selected>Select District</option>

                    {
                        district.map(d => <option value={d?.name}> {d?.name}</option>)
                    }

                </select>

                <select value={upazilasOk} onChange={(e) => setUpazilasOk(e.target.value)} name='upazilas' defaultValue="Couch Role" className="select" >

                    <option value="" disabled selected>Select Upazila</option>

                    {
                        upazilas.map(u => <option value={u?.name}> {u?.name}</option>)
                    }

                </select>

                <button className='btn btn-primary' type='submit'>
                    search
                </button>
            </form>
        </div>
    );
};

export default Search;