import React from 'react';
import { Outlet } from 'react-router';
import Aside from './Dashbord/Aside';
import Header from './Pages/Header';

const DashbordOutlate = () => {
    return (
        
       <div>
        <Header></Header>
         <div className='flex'>
            <Aside></Aside>
           <div className='flex-1 p-5'>
             <Outlet></Outlet>
           </div>
        </div>
       </div>
    );
};

export default DashbordOutlate;