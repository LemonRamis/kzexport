import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kzexport.kz";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/dashboard", "/callback", "/admin"],
            },
        ],
        sitemap: `${BASE_URL}/sitemap.xml`,
    };
}
