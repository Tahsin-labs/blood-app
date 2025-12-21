import React, { useEffect, useState } from 'react';
import useAxiosSecure from './AxiousSecure';
import { BringToFront } from 'lucide-react';

const MyRequest = () => {

    const [myRequest, setMyRequest] = useState([])
    const [totalRequest, setTotalRequest] = useState(0)
    const [itemsOfPage, setItemsOfPage] = useState(10)
    const [currentPage, setCurrentPage] = useState(1)
    const axiosSecure = useAxiosSecure()

    useEffect(() => {
        axiosSecure.get(`/my-request?page=${currentPage - 1}&size=${itemsOfPage}`)
            .then(res => {
                setMyRequest(res.data.request)
                setTotalRequest(res.data.totalRequest)
            })
    }, [axiosSecure, currentPage, itemsOfPage])

    const numberOfPage = Math.ceil(totalRequest / itemsOfPage)
    const pages = [...Array(numberOfPage).keys()].map(e => e + 1)

    // console.log(myRequest)
    // console.log(totalRequest)
    // console.log(numberOfPage)

    // console.log(pages)


    const handlePrev =()=>{
        if(currentPage>1){
            setCurrentPage(currentPage-1)
        }
          
    }
     const handleNext=()=>{
        if(currentPage < pages.length){
            setCurrentPage(currentPage+1)
        }
     }



    return (
        <div>
            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th>Hospital</th>
                            <th>District</th>
                            <th>Blood Group</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {
                            myRequest.map((request, index) => <tr>
                                <th>{(currentPage*10)+(index + 1)-10}</th>
                                <td>{request.recipientName}</td>
                                <td>{request.hospitalName}</td>
                                <td>{request.district}</td>
                                <td>{request.bloodGroup}</td>
                            </tr>)
                        }


                    </tbody>
                </table>


            </div>
            <div className='flex justify-center mt-12 gap-4'>
                <button onClick={handlePrev} className='btn'>prev</button>
                {
                    pages.map(page => <button
                     className={`btn ${page == currentPage ? 'bg-[#435585] text-white' :''}`}
                     onClick={()=>setCurrentPage(page)}
                    
                    >{page}</button>)
                }
                <button onClick={handleNext} className='btn'>Next</button>

            </div>
        </div>
    );
};

export default MyRequest;