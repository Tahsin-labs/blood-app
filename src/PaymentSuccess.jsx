import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import useAxios from './UseAxios';

const PaymentSuccess = () => {
    
    const [searchParams]= useSearchParams();
    const sessionId= searchParams.get('session_id');

    const axiosInstance = useAxios();

    useEffect(()=>{
        axiosInstance.post(`/success-payment?session_id=${sessionId}`)
        .then(res=>{
            console.log(res.data)
        })
    },[axiosInstance,sessionId])






    return (
        <div>
            <h1>your payment is done</h1>
        </div>
    );
};

export default PaymentSuccess;