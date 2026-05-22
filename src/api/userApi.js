import axios from "axios";

const api = axios.create({
   baseURL: import.meta.env.VITE_API_URL,
});


// GET USERS

export const getUsers = async () => {

  const response =
    await api.get("/users");

  return response.data;
};



// CREATE USER

export const createUser = async (
  data
) => {

  const response =
    await api.post("/users", data);

  return response.data;
};



// UPDATE USER

export const updateUser = async (
  id,
  data
) => {

  const response =
    await api.put(
      `/users/${id}`,
      data
    );

  return response.data;
};



// DELETE USER

export const deleteUser = async (
  id
) => {

  const response =
    await api.delete(`/users/${id}`);

  return response.data;
};