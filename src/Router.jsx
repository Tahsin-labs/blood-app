import { createBrowserRouter } from "react-router";
import Layout from "./Layout/Layout";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import DashbordOutlate from "./DashbordOutlate";
import MainBord from "./Dashbord/MainBord";
import AddProduct from "./Pages/AddProduct";
import AddRequst from "./Pages/AddRequst";
import AllUser from "./AllUser";
import PrivateRoute from "./Firebase/PrivateRoute";
import MyRequest from "./MyRequest";
import Donation from "./Donation";
import PaymentSuccess from "./PaymentSuccess";
import Search from "./Search";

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


        ]
    },
    {
        path: "/dashbord",
        element: <PrivateRoute><DashbordOutlate></DashbordOutlate></PrivateRoute>,
        children: [
            {
                path: 'main',
                element: <MainBord></MainBord>
            },
            {
                path: 'allUser',
                element: <AllUser></AllUser>
            },
            {
                path: 'requst',
                element: <AddRequst></AddRequst>
            },
            {
                path: 'myRequest',
                element: <MyRequest></MyRequest>
            },

        ]
    }
]);

export default router