import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../context/AppContext';

const Orders = () => {
  const{admin,axios, loading,setLoading}=useContext(AppContext);
  const{orders,setOrders}=useState([]);

  const fetchorder=async()=>{
   try {
    const {data}=await axios.get("/api/order/orders");
    console.log("dataa",data);
    if(data.success){
      setOrders(data.orders)
    }else{
      console.log(data.message);
    }
   } catch (error) {
     console.log(error);
   }
   
  }
  useEffect(()=>{
    if(admin){
      fetchorder();
    }
    
  },[])
  return (
    <div>
      <h1>78878</h1>
    </div>
  );
}

export default Orders;
