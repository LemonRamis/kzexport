"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createOrder(formData: FormData) {
    const supabase = await createClient();

    // Check auth
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const vin = formData.get("vin") as string;
    if (!vin) {
        redirect("/cars");
    }

    // Check lot exists and is active
    const { data: lot, error: lotError } = await supabase
        .from("lots")
        .select("vin, current_bid, engine_volume_l, fuel_type")
        .eq("vin", vin)
        .eq("is_active", true)
        .single();

    if (lotError || !lot) {
        redirect("/cars");
    }

    // Calculate total price in KZT
    const { data: configs } = await supabase
        .from("calculator_configs")
        .select("key, value");

    const cfg: Record<string, number> = {};
    configs?.forEach((row) => (cfg[row.key] = Number(row.value)));

    const price = Number(lot.current_bid) || 0;
    const isElectric = lot.fuel_type?.toLowerCase().includes("электро");

    const freightUsd = cfg.freight_usd ?? 1500;
    const usaLogisticsUsd = cfg.usa_logistics_usd ?? 500;
    const customsDutyPct = isElectric ? 0 : (cfg.customs_duty_pct ?? 15);
    const vatPct = cfg.vat_pct ?? 12;
    const utilizationFeeKzt = isElectric ? 0 : (cfg.utilization_fee_kzt ?? 540000);
    const registrationFeeKzt = cfg.registration_fee_kzt ?? 25000;

    const customsDutyUsd = (price * customsDutyPct) / 100;
    const vatUsd = ((price + customsDutyUsd) * vatPct) / 100;
    const totalUsd = price + freightUsd + usaLogisticsUsd + customsDutyUsd + vatUsd;
    const totalKzt = totalUsd * 470 + utilizationFeeKzt + registrationFeeKzt;

    // Check for existing order
    const { data: existingOrder } = await supabase
        .from("orders")
        .select("id")
        .eq("client_id", user.id)
        .eq("vin", vin)
        .maybeSingle();

    if (existingOrder) {
        redirect("/dashboard");
    }

    // Insert order
    const { error: insertError } = await supabase.from("orders").insert({
        client_id: user.id,
        vin: vin,
        status: "bidding",
        total_price_kzt: totalKzt,
    });

    if (insertError) {
        console.error("Order insert error:", insertError);
        redirect("/cars");
    }

    revalidatePath("/dashboard");
    redirect("/dashboard");
}
