import React, { use } from 'react';
// import { AuthContext } from '../Provider/AuthProvider';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from './AuthProvider';

const PrivateRoute = ({ children }) => {
    const { user, loading, roleLoading, userStatus } = use(AuthContext)
    console.log(userStatus,user)
    const location = useLocation()

    if (loading || roleLoading) {
        return <div className='min-h-screen flex justify-center items-center'><span className="loading loading-bars loading-xl"></span></div>;
    }






    if (user && userStatus == 'active') {
        return children;
    }
    return <Navigate state={location.pathname} to="/login"></Navigate>




};

export default PrivateRoute;