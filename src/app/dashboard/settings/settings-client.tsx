"use client";

import { useState } from "react";
import { updateProfile, updatePassword } from "@/actions/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useFormStatus } from "react-dom";

type ProfileData = {
    full_name: string | null;
    phone: string | null;
};

function SubmitButton({ children }: { children: React.ReactNode }) {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white" disabled={pending}>
            {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {children}
        </Button>
    );
}

export default function SettingsClient({ profile, email }: { profile: ProfileData; email: string }) {
    const [profileMessage, setProfileMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
    const [passwordMessage, setPasswordMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    async function handleProfile(formData: FormData) {
        setProfileMessage(null);
        const res = await updateProfile(formData);
        if (res?.error) {
            setProfileMessage({ type: "error", text: res.error });
        } else if (res?.success) {
            setProfileMessage({ type: "success", text: "Профиль успешно обновлен" });
        }
    }

    async function handlePassword(formData: FormData) {
        setPasswordMessage(null);
        const res = await updatePassword(formData);
        if (res?.error) {
            setPasswordMessage({ type: "error", text: res.error });
        } else if (res?.success) {
            setPasswordMessage({ type: "success", text: "Пароль успешно изменен" });
            (document.getElementById("passwordForm") as HTMLFormElement)?.reset();
        }
    }

    return (
        <div className="container max-w-2xl mx-auto px-4 py-8">
            <div className="flex items-center gap-4 mb-8">
                <Link href="/dashboard">
                    <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white -ml-3">
                        <ArrowLeft className="h-4 w-4 mr-1" />
                        Назад
                    </Button>
                </Link>
                <h1 className="text-2xl font-bold text-white">Настройки профиля</h1>
            </div>

            <div className="space-y-6">
                {/* Profile Settings */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader>
                        <CardTitle className="text-white text-lg">Личные данные</CardTitle>
                        <CardDescription className="text-slate-400">
                            Обновите информацию о себе
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form action={handleProfile} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-slate-300">Email</Label>
                                <Input
                                    id="email"
                                    value={email}
                                    disabled
                                    className="bg-slate-800/50 border-slate-700 text-slate-400 opacity-70"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="fullName" className="text-slate-300">Имя и Фамилия</Label>
                                <Input
                                    id="fullName"
                                    name="fullName"
                                    defaultValue={profile.full_name || ""}
                                    required
                                    className="bg-slate-950 border-slate-700 text-slate-200"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="phone" className="text-slate-300">Телефон (опционально)</Label>
                                <Input
                                    id="phone"
                                    name="phone"
                                    defaultValue={profile.phone || ""}
                                    placeholder="+7 (___) ___-__-__"
                                    className="bg-slate-950 border-slate-700 text-slate-200"
                                />
                            </div>

                            {profileMessage && (
                                <div className={`text-sm p-3 rounded-lg flex items-center gap-2 ${profileMessage.type === "error" ? "bg-red-500/10 border border-red-500/20 text-red-500" : "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"}`}>
                                    {profileMessage.type === "success" && <CheckCircle2 className="h-4 w-4" />}
                                    {profileMessage.text}
                                </div>
                            )}

                            <SubmitButton>Сохранить изменения</SubmitButton>
                        </form>
                    </CardContent>
                </Card>

                {/* Password Change */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader>
                        <CardTitle className="text-white text-lg">Изменить пароль</CardTitle>
                        <CardDescription className="text-slate-400">
                            Установите новый пароль для входа в аккаунт
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="passwordForm" action={handlePassword} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="newPassword" className="text-slate-300">Новый пароль</Label>
                                <Input
                                    id="newPassword"
                                    name="newPassword"
                                    type="password"
                                    required
                                    minLength={6}
                                    className="bg-slate-950 border-slate-700 text-slate-200"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword" className="text-slate-300">Подтвердите пароль</Label>
                                <Input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    required
                                    minLength={6}
                                    className="bg-slate-950 border-slate-700 text-slate-200"
                                />
                            </div>

                            {passwordMessage && (
                                <div className={`text-sm p-3 rounded-lg flex items-center gap-2 ${passwordMessage.type === "error" ? "bg-red-500/10 border border-red-500/20 text-red-500" : "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"}`}>
                                    {passwordMessage.type === "success" && <CheckCircle2 className="h-4 w-4" />}
                                    {passwordMessage.text}
                                </div>
                            )}

                            <SubmitButton>Обновить пароль</SubmitButton>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
