import { createBrowserRouter } from "react-router-dom";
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
import Eror from "./Eror";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <Eror />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/donation", element: <Donation /> },
            { path: "/login", element: <Login /> },
            { path: "/register", element: <Register /> },
            { path: "/payment-success", element: <PaymentSuccess /> },
            { path: "/search", element: <Search /> },
            { path: "/profile", element: <Profile /> },
        ],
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
                element: <DonorDashboard />,
            },
            {
                path: "allUser",
                element: <AllUser />,
            },
            {
                path: "requst",
                element: <AddRequst />,
            },
            {
                path: "myRequest",
                element: <MyRequest />,
            },
        ],
    },
]);

export default router;
