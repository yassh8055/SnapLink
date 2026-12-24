import urlSchema from "../models/shorturl.model.js";
export const saveShortUrl = async (shortUrl, longUrl, userId) => {
    try {
        const newUrl = new urlSchema({
            full_url: longUrl,
            short_url: shortUrl
        })
        if (userId) {
            newUrl.user = userId
        }
        await newUrl.save();
    } catch (err) {
        throw new Error("Error saving short URL: " + err.message);
    }

}

export const getUrlByShortUrl = async (shortUrl) => {
    const url = await urlSchema.findOneAndUpdate({ short_url: shortUrl }, { $inc: { clicks: 1 } });
    return url;
}

export const getCustomUrl = async (slug) => {
    return await urlSchema.findOne({ short_url: slug });
}