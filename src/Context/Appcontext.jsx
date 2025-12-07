import { createContext } from "react";
import TopDoctors from "../Components/TopDoctors";


export const AppContext = createContext();

const Appcontextprovider = (props) => {
    const value = {
       TopDoctors
    };
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};

export default Appcontextprovider;
