"use client";

import { useState, useEffect } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Calculator,
    DollarSign,
    Fuel,
    Gauge,
    Ship,
    Truck,
    ShieldCheck,
    FileText,
    Zap,
    ArrowRight,
    Info,
    TrendingUp,
    Search,
    Loader2
} from "lucide-react";
import { getMarketAverage } from "@/actions/kolesa";

type CalcConfig = Record<string, number>;

const FUEL_TYPES = [
    { value: "gasoline", label: "Бензин", icon: Fuel },
    { value: "diesel", label: "Дизель", icon: Fuel },
    { value: "electric", label: "Электро", icon: Zap },
    { value: "hybrid", label: "Гибрид", icon: Gauge },
];

const KZT_RATE = 470;

export default function CalculatorPage() {
    const [price, setPrice] = useState<string>("15000");
    const [engineVolume, setEngineVolume] = useState<string>("2.0");
    const [fuelType, setFuelType] = useState("gasoline");
    const [config, setConfig] = useState<CalcConfig | null>(null);
    const [showResult, setShowResult] = useState(false);

    // Рыночная оценка
    const [make, setMake] = useState("");
    const [model, setModel] = useState("");
    const [year, setYear] = useState("2021");
    const [marketPrice, setMarketPrice] = useState<number | null>(null);
    const [marketError, setMarketError] = useState<string | null>(null);
    const [isFetchingMarket, setIsFetchingMarket] = useState(false);

    async function handleFetchMarketPrice() {
        if (!make || !model || !year) {
            setMarketError("Введите Марку, Модель и Год");
            return;
        }
        setIsFetchingMarket(true);
        setMarketError(null);
        setMarketPrice(null);

        const res = await getMarketAverage(make, model, parseInt(year, 10));

        if (res.error) {
            setMarketError(res.error);
        } else if (res.price) {
            setMarketPrice(res.price);
        }

        setIsFetchingMarket(false);
    }

    useEffect(() => {
        const supabase = createBrowserClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        );
        supabase
            .from("calculator_configs")
            .select("key, value")
            .then(({ data }) => {
                if (data) {
                    const cfg: CalcConfig = {};
                    data.forEach((row) => (cfg[row.key] = Number(row.value)));
                    setConfig(cfg);
                }
            });
    }, []);

    const isElectric = fuelType === "electric";
    const priceNum = parseFloat(price) || 0;
    const engineNum = parseFloat(engineVolume) || 0;

    // Calculation
    const freightUsd = config?.freight_usd ?? 1500;
    const usaLogisticsUsd = config?.usa_logistics_usd ?? 500;
    const customsDutyPct = isElectric ? 0 : (config?.customs_duty_pct ?? 15);
    const vatPct = config?.vat_pct ?? 12;
    const utilizationFeeKzt = isElectric ? 0 : (config?.utilization_fee_kzt ?? 540000);
    const registrationFeeKzt = config?.registration_fee_kzt ?? 25000;

    const customsDutyUsd = (priceNum * customsDutyPct) / 100;
    const vatBaseUsd = priceNum + customsDutyUsd;
    const vatUsd = (vatBaseUsd * vatPct) / 100;

    const totalUsd = priceNum + freightUsd + usaLogisticsUsd + customsDutyUsd + vatUsd;
    const totalKzt =
        totalUsd * KZT_RATE + utilizationFeeKzt + registrationFeeKzt;

    const breakdownItems = [
        { label: "Цена авто", usd: priceNum, icon: DollarSign },
        { label: "Логистика по США", usd: usaLogisticsUsd, icon: Truck },
        { label: "Морской фрахт", usd: freightUsd, icon: Ship },
        {
            label: `Таможенная пошлина (${customsDutyPct}%)`,
            usd: customsDutyUsd,
            icon: ShieldCheck,
        },
        { label: `НДС (${vatPct}%)`, usd: vatUsd, icon: FileText },
        {
            label: "Утилизационный сбор",
            kzt: utilizationFeeKzt,
            icon: ShieldCheck,
        },
        {
            label: "Регистрация",
            kzt: registrationFeeKzt,
            icon: FileText,
        },
    ];

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-400 mb-4">
                    <Calculator className="h-3.5 w-3.5" />
                    Калькулятор «под ключ»
                </div>
                <h1 className="text-3xl font-extrabold text-white md:text-4xl">
                    Рассчитайте стоимость{" "}
                    <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                        импорта
                    </span>
                </h1>
                <p className="text-slate-500 mt-2 max-w-lg mx-auto">
                    Укажите параметры авто — мы покажем итоговую сумму с учётом всех пошлин, сборов и доставки.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
                {/* Form */}
                <Card className="border-slate-800/50 bg-slate-900/30 backdrop-blur-xl shadow-2xl shadow-blue-500/5">
                    <CardHeader>
                        <CardTitle className="text-lg text-white">Параметры авто</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div>
                                <label className="text-xs text-slate-400 mb-1 block">Марка</label>
                                <input
                                    type="text"
                                    value={make}
                                    onChange={(e) => setMake(e.target.value)}
                                    className="w-full rounded-md border border-slate-700 bg-slate-800/50 py-2 px-3 text-sm text-white focus:border-blue-500 outline-none"
                                    placeholder="Toyota"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-slate-400 mb-1 block">Модель</label>
                                <input
                                    type="text"
                                    value={model}
                                    onChange={(e) => setModel(e.target.value)}
                                    className="w-full rounded-md border border-slate-700 bg-slate-800/50 py-2 px-3 text-sm text-white focus:border-blue-500 outline-none"
                                    placeholder="Camry"
                                />
                            </div>
                            <div className="col-span-2 md:col-span-1">
                                <label className="text-xs text-slate-400 mb-1 block">Год</label>
                                <input
                                    type="number"
                                    value={year}
                                    onChange={(e) => setYear(e.target.value)}
                                    className="w-full rounded-md border border-slate-700 bg-slate-800/50 py-2 px-3 text-sm text-white focus:border-blue-500 outline-none"
                                    placeholder="2021"
                                />
                            </div>
                        </div>

                        {/* Price */}
                        <div className="space-y-2">
                            <label className="text-sm text-slate-400 flex items-center gap-1.5">
                                <DollarSign className="h-3.5 w-3.5 text-blue-400" />
                                Цена на аукционе (USD)
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    min={0}
                                    className="w-full rounded-lg border border-slate-700 bg-slate-800/50 py-3 pl-8 pr-4 text-white placeholder:text-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="15000"
                                />
                            </div>
                        </div>

                        {/* Engine Volume */}
                        <div className="space-y-2">
                            <label className="text-sm text-slate-400 flex items-center gap-1.5">
                                <Gauge className="h-3.5 w-3.5 text-blue-400" />
                                Объём двигателя (л)
                            </label>
                            <input
                                type="number"
                                value={engineVolume}
                                onChange={(e) => setEngineVolume(e.target.value)}
                                min={0}
                                step={0.1}
                                disabled={isElectric}
                                className="w-full rounded-lg border border-slate-700 bg-slate-800/50 py-3 px-4 text-white placeholder:text-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                                placeholder="2.0"
                            />
                        </div>

                        {/* Fuel Type */}
                        <div className="space-y-2">
                            <label className="text-sm text-slate-400">Тип топлива</label>
                            <div className="grid grid-cols-2 gap-2">
                                {FUEL_TYPES.map(({ value, label, icon: Icon }) => (
                                    <button
                                        key={value}
                                        onClick={() => setFuelType(value)}
                                        className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-all ${fuelType === value
                                            ? "border-blue-500 bg-blue-500/10 text-blue-400 shadow-lg shadow-blue-500/10"
                                            : "border-slate-700 bg-slate-800/30 text-slate-400 hover:border-slate-600 hover:text-white"
                                            }`}
                                    >
                                        <Icon className="h-4 w-4" />
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {isElectric && (
                            <div className="flex items-start gap-2 rounded-lg border border-green-500/20 bg-green-500/5 px-3 py-2.5 text-xs text-green-400">
                                <Zap className="h-4 w-4 mt-0.5 shrink-0" />
                                <span>
                                    Электромобили освобождены от таможенной пошлины и утилизационного сбора в РК.
                                </span>
                            </div>
                        )}

                        <Button
                            onClick={() => setShowResult(true)}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25 transition-all hover:shadow-blue-600/40"
                            size="lg"
                        >
                            Рассчитать стоимость
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardContent>
                </Card>

                {/* Result */}
                <div className={`transition-all duration-500 ${showResult ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
                    <Card className="border-slate-800/50 bg-slate-900/30 backdrop-blur-xl shadow-2xl shadow-blue-500/5 sticky top-24">
                        <CardHeader>
                            <CardTitle className="text-lg text-white">Детальный расчёт</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {breakdownItems.map(({ label, usd, kzt, icon: Icon }) => (
                                <div
                                    key={label}
                                    className="flex items-center justify-between py-2 border-b border-slate-800/50 last:border-0"
                                >
                                    <div className="flex items-center gap-2 text-sm text-slate-400">
                                        <Icon className="h-4 w-4 text-slate-600" />
                                        {label}
                                    </div>
                                    <span className="text-sm font-medium text-white">
                                        {usd !== undefined
                                            ? `$${usd.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
                                            : `₸${(kzt ?? 0).toLocaleString("ru-RU")}`}
                                    </span>
                                </div>
                            ))}

                            {/* Total */}
                            <div className="mt-4 pt-4 border-t border-slate-700">
                                <div className="flex items-baseline justify-between">
                                    <span className="text-slate-400 text-sm">Итого (USD)</span>
                                    <span className="text-2xl font-bold text-white">
                                        ${totalUsd.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                                    </span>
                                </div>
                                <div className="flex items-baseline justify-between mt-2">
                                    <span className="text-slate-400 text-sm">Итого (KZT)</span>
                                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                        ₸{totalKzt.toLocaleString("ru-RU", { maximumFractionDigits: 0 })}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-600 mt-3 flex items-start gap-1">
                                    <Info className="h-3 w-3 mt-0.5 shrink-0" />
                                    Курс: 1 USD = {KZT_RATE} KZT. Расчёт ориентировочный, итоговая сумма может отличаться.
                                </p>
                            </div>

                            {/* Выгода / Оценка рынка */}
                            <div className="mt-6 pt-6 border-t border-slate-700">
                                <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                                    Оценить выгоду (Kolesa.kz)
                                </h4>

                                {!marketPrice ? (
                                    <div className="space-y-3">
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            onClick={handleFetchMarketPrice}
                                            disabled={isFetchingMarket || !make || !model || !year}
                                            className="w-full bg-slate-800 text-slate-300 hover:bg-slate-700"
                                        >
                                            {isFetchingMarket ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Search className="w-4 h-4 mr-2" />}
                                            Найти среднюю цену в РК
                                        </Button>
                                        {marketError && <p className="text-xs text-red-400">{marketError}</p>}
                                    </div>
                                ) : (
                                    <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-sm text-slate-400">Средняя цена в РК:</span>
                                            <span className="text-white font-medium">₸{marketPrice.toLocaleString("ru-RU")}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-semibold text-emerald-400">Ваша выгода:</span>
                                            <span className="text-lg font-bold text-emerald-400">
                                                ₸{(marketPrice - totalKzt) > 0 ? (marketPrice - totalKzt).toLocaleString("ru-RU") : "0"}
                                            </span>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="w-full mt-3 text-xs text-slate-500 hover:text-white h-7"
                                            onClick={() => setMarketPrice(null)}
                                        >
                                            Пересчитать
                                        </Button>
                                    </div>
                                )}
                            </div>

                            {/* CTA */}
                            <a
                                href={`https://wa.me/77770000000?text=${encodeURIComponent(
                                    `Здравствуйте! Хочу узнать стоимость авто из США:\nЦена: $${priceNum}\nДвигатель: ${isElectric ? "Электро" : engineNum + "L"}\nИтого: $${totalUsd.toLocaleString("en-US", { maximumFractionDigits: 0 })} / ₸${totalKzt.toLocaleString("ru-RU", { maximumFractionDigits: 0 })}`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block mt-4"
                            >
                                <Button
                                    variant="outline"
                                    className="w-full border-green-500/30 text-green-400 hover:bg-green-500/10 hover:text-green-300"
                                    size="lg"
                                >
                                    Уточнить в WhatsApp
                                </Button>
                            </a>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
