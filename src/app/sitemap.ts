import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kzexport.kz";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 1,
        },
        {
            url: `${BASE_URL}/cars`,
            lastModified: new Date(),
            changeFrequency: "hourly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/calculator`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/tracking`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/login`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.3,
        },
    ];

    // Dynamic car pages
    let carPages: MetadataRoute.Sitemap = [];
    try {
        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();
        const { data: lots } = await supabase
            .from("lots")
            .select("vin, created_at")
            .eq("is_active", true);

        if (lots) {
            carPages = lots.map((lot) => ({
                url: `${BASE_URL}/cars/${lot.vin}`,
                lastModified: new Date(lot.created_at),
                changeFrequency: "daily" as const,
                priority: 0.6,
            }));
        }
    } catch {
        // Fallback if Supabase is unavailable
    }

    return [...staticPages, ...carPages];
}
