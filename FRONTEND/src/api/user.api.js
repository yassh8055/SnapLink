import axiosInstance from "../utils/axiosInstance";

export const loginUser = async (password, email) => {
    const { data } = await axiosInstance.post("/api/auth/login", { password, email })
    return data;
}

export const registerUser = async (name, password, email) => {
    const { data } = await axiosInstance.post("/api/auth/register", { name, password, email })
    return data;
}

export const logoutUser = async () => {
    const { data } = await axiosInstance.get("/api/auth/logout")
    return data;
}

export const getCurrentUser = async () => {
    const { data } = await axiosInstance.get("/api/auth/me", { silent: true })
    return data;
}

export const getUserAllUrls = async () => {
    const { data } = await axiosInstance.post("/api/user/urls")
    return data;
}