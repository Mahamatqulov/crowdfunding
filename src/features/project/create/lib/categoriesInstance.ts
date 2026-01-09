import axios from "axios";

const CATEGORY = axios.create({
  baseURL: "http://91.213.99.20:4000/api/category",
  withCredentials: true,
});

export default CATEGORY;
