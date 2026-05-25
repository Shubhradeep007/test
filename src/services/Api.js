import axios from "axios";

const API = axios.create({
  baseURL: "https://app.famunitehealthcare.com/api/v1/accounts",
});

export default API;