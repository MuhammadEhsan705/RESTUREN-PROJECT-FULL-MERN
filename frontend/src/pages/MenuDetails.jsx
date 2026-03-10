import React, { useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ArrowLeft } from 'lucide-react';

const MenuDetails = () => {
  const {id}=useParams();
  const{navigate,menuse}=useContext(AppContext);
  const{quantity,setQuantity}=useState(1);
  const menu=menuse.find((item)=>item._id===id);
  if(!menu){
    return(
      <div className='min-h-screen flex items-center justify-center bg-gray-50'>
       <div className='text-center'>
        <h2 className='text-3xl'>Menu not found</h2>
        <p className='text-gray-600 mb-6'>The item you are looking for doesn't exist</p>
        <button  onClick={()=>navigate("/menu")} className='px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full font-semibold transition-colors'>Back to menu</button>
        </div>
      </div>
    )
  }
  return (
    <div className='min-h-screen bg-gradient-to-b from-gray-50 to-white'>
      {/* back buttone */}
      <div className='container mx-auto px-4 py-6'>
      <button  onClick={()=>navigate("/menu")} className=' flex items-center gap-2 bg-yellow-500 hover:bg-yellow-500 text-white rounded-full font-semibold transition-colors group'>
        <ArrowLeft className=' w-5 h-5 group-hover:translate-x-1 transition-transform'/> 
        <span className='font-semibold'>Back to Menu</span>
      </button>

      </div>
    </div>
  );
}

export default MenuDetails;
