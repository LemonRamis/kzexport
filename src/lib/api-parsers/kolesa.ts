import * as cheerio from "cheerio";

export interface KolesaResult {
    average_price_kzt: number | null;
    samples_count: number;
    error?: string;
}

/**
 * Микро-скрапер для сайта Kolesa.kz (Узнаем среднюю рыночную базу)
 * Ищет среднюю арифметическую цену по марке, модели и году на первой странице поиска.
 */
export async function fetchKolesaAveragePrice(make: string, model: string, year: number): Promise<KolesaResult> {
    try {
        // Форматируем марку и модель для URL kolesa.kz (e.g. "Toyota", "Camry" -> "toyota/camry")
        const makeUrl = make.toLowerCase().replace(/[^a-z0-9]/g, "-");
        const modelUrl = model.toLowerCase().replace(/[^a-z0-9]/g, "-");

        // Формируем URL поиска
        const searchUrl = `https://kolesa.kz/cars/${makeUrl}/${modelUrl}/?year[from]=${year}&year[to]=${year}`;

        // Делаем HTTP запрос, маскируясь под обычный браузер
        const response = await fetch(searchUrl, {
            headers: {
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                "Accept-Language": "ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7",
            }
        });

        if (!response.ok) {
            throw new Error(`Kolesa HTTP error: ${response.status}`);
        }

        const html = await response.text();
        const $ = cheerio.load(html);

        const pricesKzt: number[] = [];

        // Парсим блоки с ценами
        $(".a-card__price").each((_, element) => {
            const rawText = $(element).text();
            // Вытаскиваем только цифры (разделители могут быть пробелами или nbsp)
            const cleanNumberStr = rawText.replace(/[^0-9]/g, "");

            if (cleanNumberStr) {
                pricesKzt.push(parseInt(cleanNumberStr, 10));
            }
        });

        if (pricesKzt.length === 0) {
            return { average_price_kzt: null, samples_count: 0 };
        }

        // Высчитываем среднюю арифметическую
        const sum = pricesKzt.reduce((acc, val) => acc + val, 0);
        const avg = Math.floor(sum / pricesKzt.length);

        return {
            average_price_kzt: avg,
            samples_count: pricesKzt.length,
        };

    } catch (e: any) {
        console.error("Kolesa Parser Error:", e);
        return { average_price_kzt: null, samples_count: 0, error: e.message };
    }
}
