"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { error: "Не авторизован" };

    const fullName = formData.get("fullName") as string;
    const phone = (formData.get("phone") as string) || null;

    if (!fullName) return { error: "Имя обязательно" };

    const { error } = await supabase
        .from("profiles")
        .update({ full_name: fullName, phone })
        .eq("id", user.id);

    if (error) return { error: error.message };

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/settings");

    return { success: true };
}

export async function updatePassword(formData: FormData) {
    const supabase = await createClient();

    const newPassword = formData.get("newPassword") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (!newPassword || newPassword.length < 6) {
        return { error: "Пароль должен содержать минимум 6 символов" };
    }

    if (newPassword !== confirmPassword) {
        return { error: "Пароли не совпадают" };
    }

    const { error } = await supabase.auth.updateUser({ password: newPassword });

    if (error) return { error: error.message };

    return { success: true };
}
