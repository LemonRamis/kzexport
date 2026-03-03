"use server";

import { createClient } from "@/lib/supabase/server";

export async function createLead(formData: FormData) {
    const supabase = await createClient();

    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;

    if (!name || name.trim().length < 2) {
        return { error: "Пожалуйста, введите корректное имя" };
    }

    if (!phone || phone.trim().length < 10) {
        return { error: "Пожалуйста, введите корректный номер телефона" };
    }

    const { error } = await supabase.from("leads").insert({
        name: name.trim(),
        phone: phone.trim(),
        status: "new",
    });

    if (error) {
        console.error("Error creating lead:", error);
        return { error: "Произошла ошибка при отправке заявки. Попробуйте позже." };
    }

    return { success: true };
}
