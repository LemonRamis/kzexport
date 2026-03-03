import { ParsedAuctionLot, ApiProviderResponse } from "./types";

/**
 * Адаптер для получения данных аукционов (Copart, IAAI, Manheim) через внешние API.
 * В боевых условиях здесь мы делаем fetch() к реальному API, например RapidAPI (AutoAstat, BidFax).
 */
export async function fetchAuctionLotApi(vinOrLot: string): Promise<ApiProviderResponse> {
    const apiKey = process.env.AUCTION_API_KEY;

    if (!apiKey) {
        // Для демонстрации работы (вместо реального API)
        // Если ключа нет, возвращаем Mock-данные
        console.warn("API_KEY не установлен. Используются моковые данные.");
        return getMockLot(vinOrLot);
    }

    try {
        // Пример вызова реального RapidAPI сервиса
        /*
        const response = await fetch(`https://autoastat-api.p.rapidapi.com/v1/search?vin=${vinOrLot}`, {
            headers: {
                "X-RapidAPI-Key": apiKey,
                "X-RapidAPI-Host": "autoastat-api.p.rapidapi.com"
            }
        });
        const data = await response.json();
        
        return {
            success: true,
            data: mapProviderDataToOurStructure(data)
        };
        */

        return getMockLot(vinOrLot); // Пока нет реального API, используем Mock
    } catch (e: any) {
        console.error("Auction API Error:", e);
        return { success: false, error: e.message || "Ошибка API провайдера" };
    }
}

// Временный мок данных для интеграции UI
function getMockLot(vinOrLot: string): ApiProviderResponse {
    const isIAAI = vinOrLot.startsWith("I");

    return {
        success: true,
        data: {
            vin: vinOrLot.length === 17 ? vinOrLot : "1C4HJXD6XMW55" + Math.floor(1000 + Math.random() * 9000),
            lot_number: vinOrLot.length < 10 ? vinOrLot : "63" + Math.floor(100000 + Math.random() * 900000),
            make: "Jeep",
            model: "Wrangler Unlimited Rubicon",
            year: 2021,
            auction_source: isIAAI ? "iaai" : "copart",
            current_bid: Math.floor(8000 + Math.random() * 15000),
            currency: "USD",
            damage_primary: "Front End",
            damage_secondary: "Undercarriage",
            engine_volume_l: 3.6,
            odometer: Math.floor(5000 + Math.random() * 45000),
            odometer_unit: "mi",
            status: "bidding",
            location_state: "TX",
            location_city: "Houston",
            images: [
                "https://images.unsplash.com/photo-1555529733-0e670560f7e1?auto=format&fit=crop&q=80&w=1200",
                "https://images.unsplash.com/photo-1506016752766-c98c1daddb16?auto=format&fit=crop&q=80&w=1200",
                "https://images.unsplash.com/photo-1510206161947-a8596ac2453c?auto=format&fit=crop&q=80&w=1200"
            ]
        }
    }
}
