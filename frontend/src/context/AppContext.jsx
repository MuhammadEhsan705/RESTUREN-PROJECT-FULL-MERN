import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:5000";
axios.defaults.withCredentials = true;

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [Loading, setLoading] = useState(false); // default false
  const [user, setUser] = useState(null);
  const[admin,setAdmin]=useState(null);
  const[categories,setCategories]=useState([]);

  const fetchCategories=async()=>{
    try {
      const {data}=await axios.get("/api/categories/all");
      if(data.success){
        setCategories(data.categories);
      }else{
        logconsole.log("failed to fetch categories");
      }
    } catch (error) {
      console.log("Error fetching categories:",error);
    }
  }
  const isAuth=async()=>{
    try {
         const {data}=await axios.get("/api/auth/is-auth");
         if(data.success){
            setUser(data.user);
         }
    } catch (error) {
        console.log(error);
    }
  }
  useEffect(()=>{
    isAuth();
    fetchCategories();
  },[])

  const value = { navigate, Loading, setLoading, user, setUser, axios ,admin,setAdmin,categories,fetchCategories};

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
