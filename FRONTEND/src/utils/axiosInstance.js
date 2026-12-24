import axios from "axios";

export const apiBaseUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10000,
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = "An unexpected error occurred.";

    if (error.code === "ECONNABORTED") {
      message = "The request timed out. Please try again.";
    } else if (!error.response) {
      message = "Unable to connect to the server.";
    } else {
      const { status, data } = error.response;

      message =
        data?.message ||
        data?.error ||
        ({
          400: "Invalid request.",
          401: "Authentication required.",
          403: "You do not have permission.",
          404: "Resource not found.",
          409: "The request conflicts with existing data.",
          422: "Please check the submitted information.",
          429: "Too many requests. Please wait and try again.",
          500: "Server error. Please try again later.",
          503: "The service is temporarily unavailable.",
        }[status] ??
          "Something went wrong.");
    }

    const originalMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message;

    if (!error.config?.silent) {
      console.error("API Error:", message);
      console.error("Original error message:", originalMessage);
      console.error("Original error:", error);
    }

    const handledError = new Error(message);
    handledError.originalError = error;
    handledError.originalMessage = originalMessage;
    handledError.status = error.response?.status;
    handledError.data = error.response?.data;

    return Promise.reject(handledError);
  }



);

export default axiosInstance;