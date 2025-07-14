import React from 'react';
import NavBar from '../components/Navbar/NavBar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';

const MainLayout = () => {
  return (
    <div>
      <NavBar></NavBar>
      <Outlet></Outlet>
      <Footer/>
    </div>
  );
};

export default MainLayout;