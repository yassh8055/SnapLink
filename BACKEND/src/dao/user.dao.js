import shortUrl from "../models/shorturl.model.js"
import User from "../models/user.model.js"

export const findUserByEmail = async (email) => {
    return await User.findOne({ email })
}

export const findUserByEmailAndPasssword = async (email) => {
    return await User.findOne({ email }).select('+password')
}

export const findUserById = async (id) => {
    return User.findById(id)
}

export const createUser = async (name, email, password) => {
    const newUser = new User({ name, email, password })
    await newUser.save()
    return newUser
}

export const getUrls = async (userId) => {
    const urls = await shortUrl.find({ user: userId })
    console.log(urls)
    return urls
}