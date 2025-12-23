import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Pages/Header';
import Footer from '../Footer';


const Layout = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
           <Footer></Footer>
        </div>
    );
};

export default Layout;