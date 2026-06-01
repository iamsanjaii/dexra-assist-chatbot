import axios from "axios";

export const apiInit = () => {
  const isServer = typeof window === "undefined";
  
  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000/api/v1",
    withCredentials: true,
  });

  return instance;
};

export const api = apiInit();
