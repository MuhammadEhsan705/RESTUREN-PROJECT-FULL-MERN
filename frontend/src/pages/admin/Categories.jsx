import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { CircleX } from 'lucide-react';

const Categories = () => {
  const {fetchCategories,categories}=useContext(AppContext);
  return (
    <div className='py-4'>
      <h1 className='text-3xl font-bold mb-3'>All Categories</h1>
      <div className='border border-gray-400 max-w-5xl mx-auto p-3'>
        <div className='grid grid-col-3 font-semibold text-gray-700'>
          <div>image</div>
          <div>name</div>
          <div>Action</div>
        
        </div>
        <hr className='w-full my-4 text-gray-200'/>
        <ul>
          {
            categories.map((item)=>{
              <div key={item._id}>
                <div className='grid grid-col-3 font-semibold text-gray-700'>
                 <div className='flex item-center gap-2 max-w-md'>
                  <img src={item.image}alt="" className='w-24 h-24'/>
                 </div>
                 <p>{item.name}</p>
                 <p className='text-red-600 cursor-pointer hover:underline' >
                  <CircleX/>
                 </p>
                </div>
                <hr className='w-full text-gray-300'/>

              </div>
            })
          }
        </ul>
      </div>
    </div>
  );
}

export default Categories;
