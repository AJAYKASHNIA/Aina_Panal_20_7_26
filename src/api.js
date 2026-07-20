import axios from "axios";

const api = axios.create({
  baseURL: "https://api.ainaindia.org/api/",
  //baseURL: "http://localhost:5111/api/",
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;