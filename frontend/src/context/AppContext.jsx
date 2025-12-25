import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

axios.defaults.baseURL = "http://localhost:5000";
axios.defaults.withCredentials = true;

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [Loading, setLoading] = useState(true); // start true while checking auth
  const [user, setUser] = useState(null);

  const isAuth = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get("/api/auth/is-auth");

      if (data.success) {
        setUser(data.user);
      } else {
        setUser(null);
        toast.error("You are not authenticated");
      }
    } catch (error) {
      setUser(null);
      const message =
        error?.response?.data?.message || error.message || "Network error";
      toast.error(`Auth check failed: ${message}`);
      console.log("Axios is-auth error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    isAuth();
  }, []);

  const value = { navigate, Loading, setLoading, user, setUser, axios };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
