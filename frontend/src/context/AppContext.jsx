import { Children } from "react";
import { createContext } from "react";
import {useNavigate} from "react-router-dom"

export const AppContext=createContext();


const AppContextProvider=({Children})=>{
    const navigate=useNavigate();
    const value={navigate};
    return(
        <AppContext.Provider value={value} >
            {Children}
        </AppContext.Provider>
    )
}


export default AppContextProvider;