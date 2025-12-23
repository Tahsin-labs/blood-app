import { createBrowserRouter } from "react-router";
import Layout from "./Layout/Layout";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import DashbordOutlate from "./DashbordOutlate";


import AddRequst from "./Pages/AddRequst";
import AllUser from "./AllUser";
import PrivateRoute from "./Firebase/PrivateRoute";
import MyRequest from "./MyRequest";
import Donation from "./Donation";
import PaymentSuccess from "./PaymentSuccess";
import Search from "./Search";
import Profile from "./Profile";
import DonorDashboard from "./DonorDashboard";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout></Layout>,
        children: [
            {
                path: '/',
                Component: Home
            },
            {
                path: '/donation',
                Component: Donation
            },
            {
                path: "login",
                Component: Login
            },
            {
                path: "register",
                Component: Register
            },
            {
                path: "payment-success",
                Component: PaymentSuccess
            },
            {
                path: "search",
                Component: Search
            },
            {
                path: "profile",
                Component: Profile
            },


        ]
    },
    {
        path: "/dashbord",
        element: (
            <PrivateRoute>
                <DashbordOutlate />
            </PrivateRoute>
        ),
        children: [
            {
                index: true,
                element: <DonorDashboard />
            },
            {
                path: 'allUser',
                element: <AllUser />
            },
            {
                path: 'requst',
                element: <AddRequst />
            },
            {
                path: 'myRequest',
                element: <MyRequest />
            }
        ]
    }

]);

export default router