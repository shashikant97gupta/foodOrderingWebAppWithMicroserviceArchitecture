import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { authServiceUrl } from "../main";
import axios from "axios";
import type { User, AppContextType, LocationData } from "../types";

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
    children: ReactNode
}

export const AppProvider = ({children}: AppProviderProps) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAuth, setIsAuth] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);

    const [location, setLocation] = useState<LocationData | null>(null);
    const [loadingLocation, setLoadingLocation] = useState<boolean>(false);
    const [city, setCity] = useState("Fetching Location...");


    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");

                const { data } = await axios.get(`${authServiceUrl}/api/auth/myProfile`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setUser(data.user);
                setIsAuth(true);
            } catch (error) {
                console.log("Error while logging in", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    useEffect(() => {
        if(!navigator.geolocation) 
            return alert("Please allow location to continue");
        setLoadingLocation(true);

        navigator.geolocation.getCurrentPosition(async(position) => {
            const { latitude, longitude } = position.coords;
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                const data = await res.json();
                setLocation({
                    latitude, longitude, formattedAddress: data.display_name || "current location"
                });

                setCity(
                    data.address.city || data.address.town || data.address.village || "Your Location"
                );

            } catch (error) {
                setLocation({
                    latitude,
                    longitude,
                    formattedAddress: "Current Location"
                })                

                setCity("Failed to Load");
            }
        })
    }, [])

return (<AppContext.Provider value={{
    isAuth, loading, setIsAuth, setLoading, setUser, user, location, loadingLocation, city
}}> {children} </AppContext.Provider>)
}

export const useAppData = ():AppContextType => {
    const context = useContext(AppContext);
    if(!context){
        throw new Error("useAppData must be used within AppProvider");
    }
    return context;
}