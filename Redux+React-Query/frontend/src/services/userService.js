import axios from "axios";
// ! login // return  a promise

export const loginAPI = async ({ email, password }) => {
  const response = await axios.post("http://localhost:3000/api/users/login", {
    email,
    password,
  });

  return response.data;
};

//! register
export const registerAPI = async ({ email, password, username }) => {
  const response = await axios.post(
    "http://localhost:3000/api/users/register",
    { email, password, username },
  );

  return response.data;
};

//! profile
export const profileAPI = async (token) => {
  const response = await axios.get(
    "http://localhost:3000/api/users/profile",
    { 
      headers:{
        Authorization:`Bearer ${token}`,
      }
     },
  );

  return response.data;
};
