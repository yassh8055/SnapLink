
import { createShortUrlWithoutUser, createShortUrlWithUser } from "../services/shortUrl.service.js"
import { getUrlByShortUrl } from "../dao/shortUrl.js";
import { validateUrl } from "../utils/urlValidator.js";

export const createShortUrl = async (req, res, next) => {
    try {
        const validatedUrl = validateUrl(req.body?.url)
        console.log(validatedUrl);
        if (!validatedUrl) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid http or https URL.",
            });
        }
        const {slug} = req.body || {};
        let shortUrl;
        if (req.user) {
            shortUrl = await createShortUrlWithUser(validatedUrl, req.user._id, slug);

        } else {
            shortUrl = await createShortUrlWithoutUser(validatedUrl);
        }

        res.status(200).json({ shortUrl: process.env.APP_URL + shortUrl });

    } catch (err) {
        next(err);
    }

}

export const redirectFromShortUrl = async (req, res) => {
    const { id } = req.params;
    const url = await getUrlByShortUrl(id);
    if (url) {
        res.redirect(url.full_url);
    }
    else {
        res.status(404).send("URL not found");
    }
}