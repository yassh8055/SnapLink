import { getUrls } from "../dao/user.dao.js"
export const getUserUrls = async (req, res) => {
    const { _id } = req.user;
    const urls = await getUrls(_id.toString());
    console.log(urls)
    res.status(200).json({ urls });
}