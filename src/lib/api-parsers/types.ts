export interface ParsedAuctionLot {
    vin: string;
    make: string;
    model: string;
    year: number;
    auction_source: "copart" | "iaai" | "manheim";
    lot_number: string;
    current_bid: number;
    currency: "USD";
    damage_primary: string;
    damage_secondary: string | null;
    odometer: number;
    odometer_unit: "mi" | "km";
    engine_volume_l: number | null;
    status: string;
    images: string[];
    location_state: string;
    location_city: string;
}

export interface ApiProviderResponse {
    success: boolean;
    data?: ParsedAuctionLot;
    error?: string;
}
