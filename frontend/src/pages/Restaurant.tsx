import { useEffect, useState } from "react";
import type { IRestaurant } from "../types";
import axios from "axios";
import { authServiceUrl, restaurantServiceUrl } from "../main";

const Restaurant = () => {
  const [restaurant, setRestaurant] = useState<IRestaurant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchRestaurant = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setRestaurant(null);
        return;
      }

      const { data } = await axios.get(
        `${restaurantServiceUrl}/api/restaurant/my`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRestaurant(data.restaurant ?? null);

      if (data.token) {
        localStorage.setItem("token", data.token);
      }
    } catch (error) {
      console.error("Failed to fetch restaurant:", error);
      setRestaurant(null);
    } finally {
      setLoading(false);
    }
  };

  void fetchRestaurant();
}, []);

if(loading)
  return (
    <div className="flex min-h-screen items-center justify-center"> 
      <p className="text-gray-500"> Loading your restaurant... </p>
    </div>
  )

  return (
    <div>Restaurant</div>
  )
}

export default Restaurant