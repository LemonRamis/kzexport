import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AuthForm from "./auth-form";

export default async function LoginPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
        redirect("/dashboard");
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
            <div className="w-full max-w-md px-4">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white tracking-tight">
                        🚗 KZ Export
                    </h1>
                    <p className="text-slate-400 mt-2">
                        Платформа импорта авто из США
                    </p>
                </div>
                <AuthForm />
            </div>
        </div>
    );
}
