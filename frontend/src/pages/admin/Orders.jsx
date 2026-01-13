import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../context/AppContext';

const Orders = () => {
  const { admin, axios, loading, setLoading } = useContext(AppContext);
  const { orders, setOrders } = useState([]);

  const fetchorder = async () => {
    try {
      const { data } = await axios.get("/api/order/orders");
      console.log("dataa", data);
      if (data.success) {
        setOrders(data.orders)
      } else {
        console.log(data.message);
      }
    } catch (error) {
      console.log(error);
    }

  }
  useEffect(() => {
    if (admin) {
      fetchorder();
    }

  }, [])
  return (
    <div className='py-24 px-3 sm:px-6'>
      <h1 className='text-3xl font-bold text-center my-3'>All Orders</h1>
      <div className='border border-gray-400 max-w-5xl mx-auto p-3 rounded-lg'>
        {/* Header */}
        <div className='hidden md:grid grid-cols-5 font-semibold text-gray-700 mb-4'>
          <div>Name</div>
          <div>Address</div>
          <div>Total Amount</div>
          <div>Payment method</div>
          <div>Status</div>
          {/* item */}
          <ul className="space-y-4">
            {orders.map((item) => (
              <li key={item._id} className='border rounded-lg p-3 md:p-2'>
                <div className='flex flex-col md:grid md:grid-cols-5 md:items-center gap-2 md:gap-0'>
                  <p className='font-medium text-center md:text-left'>{item?.user.name}</p>
                  <p className='text-gray-600 hidden md:block'>{item?.address}</p>
                  <p className='font-medium text-center md:text-left'>${item?.totalAmount}</p>
                  <p className='font-medium text-center md:text-left'>{item.paymentMethod}</p>
                  <div className='flex justify-center md:justify-start items-center gap-2 md:gap-5 mt-2 md:mt-0'>
                    <select className='border rounded-md px-3 py-2' disabled={loading} name='status' value={item.status} onChange={(e)=>handleStatusChange(item._id, e.target.value)} ></select>
                  
                  </div>
                  

                </div>
              </li>
            ))}

          </ul>
        </div>
      </div>
    </div>
  );
}

export default Orders;
