"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const VALID_STATUSES = ["new", "in_progress", "completed", "rejected"] as const;

export async function updateLeadStatus(leadId: string, status: string) {
    const supabase = await createClient();

    // Check auth and role
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        return { error: "Не авторизован" };
    }

    const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (profile?.role !== "admin") {
        return { error: "Нет доступа" };
    }

    if (!VALID_STATUSES.includes(status as any)) {
        return { error: "Недопустимый статус" };
    }

    const { error } = await supabase
        .from("leads")
        .update({ status: status as (typeof VALID_STATUSES)[number] })
        .eq("id", leadId);

    if (error) {
        console.error("Error updating lead status:", error);
        return { error: "Ошибка при обновлении статуса" };
    }

    revalidatePath("/admin/leads");
    revalidatePath("/admin");
    return { success: true };
}
