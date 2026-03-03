/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Search,
    Package,
    ShoppingCart,
    CheckCircle2,
    Truck,
    Ship,
    ShieldCheck,
    MapPin,
    Car,
    AlertCircle,
} from "lucide-react";

const ORDER_STEPS = [
    { key: "bidding", label: "Торги на аукционе", desc: "Делаем ставку на выбранный автомобиль", icon: ShoppingCart },
    { key: "won", label: "Аукцион выигран", desc: "Автомобиль куплен, оформляем документы", icon: CheckCircle2 },
    { key: "shipping_usa", label: "Доставка по США", desc: "Транспортировка к порту отправления", icon: Truck },
    { key: "ocean_transit", label: "Океанский транзит", desc: "Контейнерная перевозка через океан", icon: Ship },
    { key: "customs_kz", label: "Таможня Казахстан", desc: "Растаможка и оформление в РК", icon: ShieldCheck },
    { key: "delivered_almaty", label: "Доставлено в Алматы", desc: "Автомобиль готов к выдаче", icon: MapPin },
];

type OrderResult = {
    vin: string;
    status: string;
    total_price_kzt: number;
    created_at: string;
    lots: {
        make: string;
        model: string;
        year: number;
        images: string[] | null;
    } | null;
};

export default function TrackingPage() {
    const [vin, setVin] = useState("");
    const [result, setResult] = useState<OrderResult | null>(null);
    const [notFound, setNotFound] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        if (!vin.trim()) return;

        setLoading(true);
        setNotFound(false);
        setResult(null);

        const supabase = createBrowserClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        );

        const { data, error } = await supabase
            .from("orders")
            .select("vin, status, total_price_kzt, created_at, lots(make, model, year, images)")
            .eq("vin", vin.trim().toUpperCase())
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();

        setLoading(false);

        if (error || !data) {
            setNotFound(true);
        } else {
            setResult(data as unknown as OrderResult);
        }
    }

    const currentStepIdx = result
        ? ORDER_STEPS.findIndex((s) => s.key === result.status)
        : -1;

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-400 mb-4">
                    <Package className="h-3.5 w-3.5" />
                    Отслеживание доставки
                </div>
                <h1 className="text-3xl font-extrabold text-white md:text-4xl">
                    Где ваш{" "}
                    <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                        автомобиль?
                    </span>
                </h1>
                <p className="text-slate-500 mt-2 max-w-lg mx-auto">
                    Введите VIN-код чтобы отследить текущий статус доставки вашего авто из США.
                </p>
            </div>

            {/* Search */}
            <form
                onSubmit={handleSearch}
                className="max-w-xl mx-auto mb-10"
            >
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                    <input
                        type="text"
                        value={vin}
                        onChange={(e) => setVin(e.target.value.toUpperCase())}
                        placeholder="Введите VIN-код (например, 1HGCV1F34LA000001)"
                        className="w-full rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm py-4 pl-12 pr-32 text-white placeholder:text-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm"
                        maxLength={17}
                    />
                    <Button
                        type="submit"
                        disabled={loading}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"
                    >
                        {loading ? "Поиск..." : "Найти"}
                    </Button>
                </div>
            </form>

            {/* Not Found */}
            {notFound && (
                <Card className="max-w-xl mx-auto border-slate-800/50 bg-slate-900/30 backdrop-blur-sm">
                    <CardContent className="py-10 text-center">
                        <AlertCircle className="h-10 w-10 mx-auto mb-3 text-slate-600" />
                        <p className="text-slate-400 mb-1">Заказ не найден</p>
                        <p className="text-xs text-slate-600">
                            Проверьте VIN-код или обратитесь в поддержку.
                        </p>
                    </CardContent>
                </Card>
            )}

            {/* Result */}
            {result && (
                <div className="max-w-2xl mx-auto">
                    {/* Car Info */}
                    <Card className="border-slate-800/50 bg-slate-900/30 backdrop-blur-sm mb-6 overflow-hidden">
                        <CardContent className="p-5">
                            <div className="flex items-center gap-4">
                                <div className="w-20 h-20 rounded-lg bg-slate-800 overflow-hidden shrink-0">
                                    {result.lots?.images?.[0] ? (
                                        <img
                                            src={result.lots.images[0]}
                                            alt={`${result.lots.make} ${result.lots.model}`}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-slate-600">
                                            <Car className="h-6 w-6" />
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white text-lg">
                                        {result.lots
                                            ? `${result.lots.make} ${result.lots.model} ${result.lots.year}`
                                            : result.vin}
                                    </h3>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        VIN: {result.vin}
                                    </p>
                                    <p className="text-sm text-blue-400 mt-1 font-medium">
                                        ₸{Number(result.total_price_kzt).toLocaleString("ru-RU", { maximumFractionDigits: 0 })}
                                        <span className="text-slate-600 font-normal"> • под ключ</span>
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Timeline */}
                    <Card className="border-slate-800/50 bg-slate-900/30 backdrop-blur-sm">
                        <CardContent className="p-6">
                            <div className="relative">
                                {ORDER_STEPS.map((step, idx) => {
                                    const isCompleted = idx <= currentStepIdx;
                                    const isCurrent = idx === currentStepIdx;
                                    const isLast = idx === ORDER_STEPS.length - 1;
                                    const StepIcon = step.icon;

                                    return (
                                        <div key={step.key} className="flex gap-4">
                                            {/* Line + Dot */}
                                            <div className="flex flex-col items-center">
                                                <div
                                                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all ${isCurrent
                                                        ? "border-blue-500 bg-blue-500/20 text-blue-400 shadow-lg shadow-blue-500/20 animate-pulse"
                                                        : isCompleted
                                                            ? "border-blue-500/50 bg-blue-500/10 text-blue-400/70"
                                                            : "border-slate-700 bg-slate-800 text-slate-600"
                                                        }`}
                                                >
                                                    <StepIcon className="h-5 w-5" />
                                                </div>
                                                {!isLast && (
                                                    <div
                                                        className={`w-0.5 h-12 ${idx < currentStepIdx
                                                            ? "bg-blue-500/40"
                                                            : "bg-slate-800"
                                                            }`}
                                                    />
                                                )}
                                            </div>

                                            {/* Content */}
                                            <div className={`pb-10 ${isLast ? "pb-0" : ""}`}>
                                                <h4
                                                    className={`font-medium ${isCompleted
                                                        ? "text-white"
                                                        : "text-slate-600"
                                                        }`}
                                                >
                                                    {step.label}
                                                    {isCurrent && (
                                                        <span className="ml-2 inline-flex items-center rounded-full bg-blue-500/10 px-2 py-0.5 text-xs text-blue-400 border border-blue-500/20">
                                                            текущий
                                                        </span>
                                                    )}
                                                </h4>
                                                <p
                                                    className={`text-sm mt-0.5 ${isCompleted
                                                        ? "text-slate-400"
                                                        : "text-slate-700"
                                                        }`}
                                                >
                                                    {step.desc}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
