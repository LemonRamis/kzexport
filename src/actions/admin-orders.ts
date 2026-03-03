"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const VALID_STATUSES = [
    "bidding",
    "won",
    "shipping_usa",
    "ocean_transit",
    "customs_kz",
    "delivered_almaty",
] as const;

export async function updateOrderStatus(formData: FormData) {
    const supabase = await createClient();

    // Verify admin
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (profile?.role !== "admin") return;

    const orderId = formData.get("orderId") as string;
    const status = formData.get("status") as string;

    if (!orderId || !VALID_STATUSES.includes(status as (typeof VALID_STATUSES)[number])) return;

    await supabase
        .from("orders")
        .update({ status: status as (typeof VALID_STATUSES)[number] })
        .eq("id", orderId);

    revalidatePath("/admin/orders");
}
