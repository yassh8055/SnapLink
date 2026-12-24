import { getCurrentUser } from "../api/user.api.js";
import { redirect } from "@tanstack/react-router";
import { login } from "../store/slice/authSlice.js";

export const checkAuth = async ({ context }) => {
    try {
        const { queryClient, store } = context
        const user = await queryClient.ensureQueryData({
            queryKey: ["currentUser"],
            queryFn: getCurrentUser
        })
        if (!user) return false;
        store.dispatch(login(user))
        const { isAuthenticated } = store.getState().auth;
        if (!isAuthenticated) return false;
        return true;
    } catch (err) {
        if (err.status !== 401) {
            console.error("Error checking authentication:", err)
        }
        return redirect({ to: "/auth" })
    }
}