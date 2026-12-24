
import { createUser, findUserByEmail, findUserByEmailAndPasssword } from "../dao/user.dao.js"
import { ConflictError } from "../utils/errorHandler.js"
import { signToken } from "../utils/helper.js"

export const registerUser = async (name, email, password) => {
    const user = await findUserByEmail(email)
    if (user) throw new ConflictError("user already exists")

    const newUser = await createUser(name, email, password)
    const token = signToken({ id: newUser.id })
    return { token, user: newUser }
}

export const loginUser = async (email, password) => {
    const user = await findUserByEmailAndPasssword(email)
    if (!user) throw new ConflictError("invalid credentials")

    const isMatch = await user.comparepassword(password)
    if (!isMatch) throw new ConflictError("invalid credentials")

    const token = signToken({ id: user.id })
    return { token, user }
}