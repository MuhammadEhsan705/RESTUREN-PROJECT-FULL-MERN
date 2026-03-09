import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { Search } from "lucide-react";
import Menucard from "../components/Menucard";


const Menu = () => {
   const{menuse}=useContext(AppContext);
   const[searchQuery, setSearchQuery]=useState("");
   const[filterMenu,setFilterMenu]=useState([]);

   useEffect(()=>{
    if(searchQuery ==="")
      {setFilterMenu(menuse);}else{
        const filtered=menuse.filter((menu)=>menu.name.toLowerCase().includes(searchQuery.toLowerCase()));
        setFilterMenu(filtered);
      }
   },[searchQuery,menuse]);
   const handleclearSearch=()=>{
    setSearchQuery("");
   };
  return (
    <div className="min-h-screen bg-gradiient-to-b from-gray-50 to-white py-12">
      {/* header section  */}
      <div className="container mx-auto px-4">
        <div>
          <h1>{""}our <span className="text-yellow-500">Menu</span></h1>
          <p className='text-gray-600 max-w-2xl mx-auto'>Explore our delicious selection of handcrafted dishes made with the finest ingredients </p>
          {/* Serachbox */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform-translate-y-1/2 text-gray-400 w-5 h-5"/>
               <input type="text " placeholder="Search for your favorite dish..." value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className=" w-full pl-12 pr-12 py-4 rounded-full border-2 border-gray-200 focus:border-yellow-500 focus:outline-none transition-colors duration-300 text-gray-700 placeholder-gray-400 shadow-md"/>
               {
                searchQuery&&(
                  <button onClick={handleclearSearch} className="abolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                    <X className="w-5 h-5"/>
                  </button>
                )
               }
            </div>

          </div>
        </div>
        {/* result count */}
           <div className="mb-6">
                <p className="text-gray-600 text-center">
                  {searchQuery?(
                    <>
                    Found {""}<span className=" font-semibold text-yellow-600">{filterMenu.length}</span>{
                      filterMenu.length=== 1?"result":"results"
                    } for {searchQuery}
                    </>
                  ):(
                    <>
                    showing {""} <span className="font-semibold text-yellow-600">{filterMenu.length}</span>{
                      filterMenu.length===1?"dish":"dishes"
                    }
                    </>
                  )}
                </p>
           </div>
           {/* Menu Grid */}
           {
            filterMenu.length>0?(
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{
                filterMenu.map((menu)=>(
                  <Menucard menu={menu} key={menu._id}/>
                ))
              }
              </div>
            ):(
              <div className="text-center">
                <p className="text-gray-600">No results found for "{searchQuery}"</p>
                <button onClick={handleclearSearch} className="abolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                    <X className="w-5 h-5"/>
                  </button>
                
              </div>
            )
           }
      </div>
    </div>
  );
}

export default Menu;
