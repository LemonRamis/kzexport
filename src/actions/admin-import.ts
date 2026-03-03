"use server";

import { createClient } from "@/lib/supabase/server";
import { fetchAuctionLotApi } from "@/lib/api-parsers/auctions";
import { revalidatePath } from "next/cache";

export async function importLotFromApi(vinOrLot: string) {
    const supabase = await createClient();

    // 1. Проверка прав администратора
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "Не авторизован" };

    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
    if (profile?.role !== "admin") return { error: "Доступ запрещен" };

    if (!vinOrLot || vinOrLot.trim().length < 5) {
        return { error: "Введите корректный VIN или номер Лота" };
    }

    // 2. Обращение к нашему абстрактному API Сервису (Astat / BidFax)
    const apiRes = await fetchAuctionLotApi(vinOrLot.trim());

    if (!apiRes.success || !apiRes.data) {
        return { error: apiRes.error || "Не удалось найти лот на аукционах США" };
    }

    const lot = apiRes.data;

    // 3. Подготовка данных для вставки (маппинг)
    // Генерируем красивый title (например "2021 Jeep Wrangler Unlimited Rubicon")
    const title = `${lot.year} ${lot.make} ${lot.model}`;

    const insertData = {
        vin: lot.vin,
        make: lot.make,
        model: lot.model,
        year: lot.year,
        title: title,
        auction_source: lot.auction_source as any,
        current_bid: lot.current_bid,
        odometer: lot.odometer,
        engine_volume_l: lot.engine_volume_l || 0,
        fuel_type: "Бензин", // Можем расширить API для точного парсинга типа топлива
        transmission: "Автомат", // Аналогично
        is_active: true,
        images: lot.images || [],
    };

    // 4. Upsert (Обновить если существует, вставить если нет)
    const { error: upsertError } = await supabase
        .from("lots")
        .upsert(insertData, { onConflict: 'vin' });

    if (upsertError) {
        console.error("Error inserting lot:", upsertError);
        return { error: "Ошибка при сохранении лота в базу данных" };
    }

    revalidatePath("/admin/import");
    revalidatePath("/cars");

    return { success: true, lot: insertData };
}
