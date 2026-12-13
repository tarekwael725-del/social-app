
import Navbar from './../Navbar/Navbar';
import Footer from './../Footer/Footer';
import { Outlet } from 'react-router-dom';
export default function Layout() {
  return (
    <div>
      <Navbar/>


    <div className='min-h-screen py-20 bg-white'>

         <Outlet/>

    </div>

      <Footer/>


    </div>
  )
}
