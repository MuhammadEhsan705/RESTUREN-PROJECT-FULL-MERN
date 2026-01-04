import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import {LayoutDashboard,Plus,Package, ShoppingCart, BookAIcon, X, Menu,Grid3X3 } from "lucide-react"
import { useLocation } from 'react-router-dom';
import  {toast} from "react-hot-toast"
const AdminLayout = () => {
  const{setAdmin,axios}=useContext(AppContext);
  const location=useLocation();
  const[sidebarOpen,setSidebarOpen]=useState(false);
  const menuItems=[
    {
      path:"/admin",
      name:"Dashboard",
      icon:LayoutDashboard,
      exact:true,
    },{
      path:"/admin/add-category",
      name:"Add Category",
      icon:Plus,
     
    },
    {
      path:"/admin/add-category",
      name:"Add Category",
      icon:Plus,
     
    },
    {
      path:"/admin/add-menu",
      name:"Add Menu",
      icon:Package,
     
    },
    {
      path:"/admin/categories",
      name:"All Categories",
      icon:Grid3X3,
     
    },
    {
      path:"/admin/menus",
      name:"All Menus",
      icon:Grid3X3,
     
    },
    {
      path:"/admin/orders",
      name:"Orders",
      icon:ShoppingCart,
     
    },
    {
      path:"/admin/bookings",
      name:"Bookings",
      icon:BookAIcon,
     
    },
    
  ];
  const isActive=(path,exact=false)=>{
    if(exact){
      return location.pathname===path;
    }
    return location.pathname===path;
  }
  const logout=async()=>{
    try {
      const {data}=await axios.post("/api/auth/logout")
      if(data.success){
        toast.success(data.message)
        setAdmin(null);
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error("Something went wrong")
      
    }
  }
  
  return (
    <div className='flex h-screen bg-gray-100'>
      {/* mobile menu  */}
      <div onClick={()=>setSidebarOpen(!sidebarOpen)} className='lg:hidden fixed top-4 left-4 z-50'>
        <button className='p-2 rounded-md bg-white shadow-lg hover:bg-gray-50 transition-colors'>
          {sidebarOpen?<X size={24}/>:<Menu size={24}/> }
        </button>
      </div>
     
    </div>
  );
}


export default AdminLayout;
