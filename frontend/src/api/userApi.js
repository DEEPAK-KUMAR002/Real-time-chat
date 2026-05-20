import api from "./http.js";

export const fetchUsers = async (search = "") => {
  const { data } = await api.get("/users", { params: { search } });
  return data;
};

export const updateProfile = async (formData) => {
  const { data } = await api.put("/users/profile", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return data;
};
