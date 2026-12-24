import { cookieOptions } from "../config/config.js"
import { registerUser, loginUser } from "../services/auth.service.js"
export const register_user = async (req, res) => {

    const { name, email, password } = req.body
    const { token, user } = await registerUser(name, email, password)

    req.user = user
    res.cookie("accessToken", token, cookieOptions)
    res.status(200).json({ message: "registration successful" })

}

export const login_user = async (req, res) => {
    const { email, password } = req.body
    const { token, user } = await loginUser(email, password)

    req.user = user
    res.cookie("accessToken", token, cookieOptions)
    res.status(200).json({ user: user, message: "login successful" })

}

export const logout_user = async (req, res) => {
    res.clearCookie("accessToken", cookieOptions)
    res.status(200).json({ message: "logout successful" })
}

export const get_current_user = async (req, res) => {
    const user = req.user
    res.status(200).json({ user })
}