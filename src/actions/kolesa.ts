"use server";

import { fetchKolesaAveragePrice } from "@/lib/api-parsers/kolesa";

export async function getMarketAverage(make: string, model: string, year: number) {
    if (!make || !model || !year) {
        return { error: "Заполните марку, модель и год" };
    }

    const result = await fetchKolesaAveragePrice(make, model, year);

    if (result.error) {
        return { error: "Не удалось получить данные с Kolesa.kz" };
    }

    if (!result.average_price_kzt) {
        return { error: "По вашим параметрам не найдено авто на рынке РК" };
    }

    return { success: true, price: result.average_price_kzt, count: result.samples_count };
}
