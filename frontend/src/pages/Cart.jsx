import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Cart = () => {
  const{cart,totalPrice,navigate}=useContext(AppContext);
  if(!cart ||!cart.items ||cart.items.length===0){
    return <div className='flex flex-col items-center justify-center h-64'>
      <h2 className='text-2xl font-semibold text-gray-700'>Your Cart is Empty</h2>
    </div>
    
  }
  return (
    <div className='max--w-4xl mxauto mr-10 bg-white shadow-lg rounded-2xlp-6'>
      <h2 className='text-2xl font-semibold mb-6 text-center'>Your Cart</h2>

      {/* tabels */}
      <div className='overflow-x-auto'> 
        <table className='min-w-full border border-gray-200 rounded-lg'>
            <thead className='bg-gray-100'>
              <tr>
                <th>Item</th>
              </tr>
              </thead> </table>  </div>


    </div>
  );
}

export default Cart;
 