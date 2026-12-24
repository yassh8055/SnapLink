import { nanoid } from "nanoid";
import { saveShortUrl, getCustomUrl } from "../dao/shortUrl.js"
export const createShortUrlWithoutUser = async (url) => {
    const shortUrl = nanoid(7);
    if (!shortUrl) throw new Error("Short URL generation failed");
    await saveShortUrl(shortUrl, url)
    return shortUrl;
}

export const createShortUrlWithUser = async (url, userId, slug) => {
    const shortUrl = slug || nanoid(7);

    if (slug) {
        const exists = await getCustomUrl(slug);
        if (exists) throw new Error("Custom URL already exists");
    }

    await saveShortUrl(shortUrl, url, userId);
    return shortUrl;
}