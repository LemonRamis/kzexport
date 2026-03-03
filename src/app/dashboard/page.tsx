/* eslint-disable @next/next/no-img-element */
import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import {
    Package,
    Car,
    ShoppingCart,
    User,
    ArrowRight,
    CheckCircle2,
    Circle,
    Truck,
    Ship,
    ShieldCheck,
    MapPin,
} from "lucide-react";

const ORDER_STEPS = [
    { key: "bidding", label: "Торги", icon: ShoppingCart },
    { key: "won", label: "Выиграно", icon: CheckCircle2 },
    { key: "shipping_usa", label: "Доставка по США", icon: Truck },
    { key: "ocean_transit", label: "Океанский транзит", icon: Ship },
    { key: "customs_kz", label: "Таможня РК", icon: ShieldCheck },
    { key: "delivered_almaty", label: "Доставлено", icon: MapPin },
];

function getStepIndex(status: string) {
    return ORDER_STEPS.findIndex((s) => s.key === status);
}

export default async function DashboardPage() {
    const userData = await getUser();
    if (!userData) return null;

    const supabase = await createClient();
    const { data: orders } = await supabase
        .from("orders")
        .select("*, lots(*)")
        .eq("client_id", userData.user.id)
        .order("created_at", { ascending: false });

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-white">Личный кабинет</h1>
            </div>

            <div className="grid gap-6 lg:grid-cols-3 mb-8">
                {/* Profile Card */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
                        <CardTitle className="text-base text-white flex items-center gap-2">
                            <User className="h-4 w-4 text-blue-400" />
                            Профиль
                        </CardTitle>
                        <Link href="/dashboard/settings">
                            <Button variant="ghost" size="sm" className="h-8 text-xs text-slate-400 hover:text-white">
                                Настройки
                            </Button>
                        </Link>
                    </CardHeader>
                    <CardContent className="space-y-1.5 text-sm text-slate-400">
                        <p>
                            <span className="text-slate-600">Имя:</span>{" "}
                            {userData.profile?.full_name || "Не указано"}
                        </p>
                        <p>
                            <span className="text-slate-600">Email:</span>{" "}
                            {userData.user.email}
                        </p>
                        <p>
                            <span className="text-slate-600">Роль:</span>{" "}
                            {userData.profile?.role || "client"}
                        </p>
                    </CardContent>
                </Card>

                {/* Orders Summary */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base text-white flex items-center gap-2">
                            <Package className="h-4 w-4 text-blue-400" />
                            Мои заказы
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-400">
                        <p className="text-3xl font-bold text-white mb-1">
                            {orders?.length || 0}
                        </p>
                        <p className="text-slate-500">активных заказов</p>
                    </CardContent>
                </Card>

                {/* Quick Action */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base text-white flex items-center gap-2">
                            <Car className="h-4 w-4 text-blue-400" />
                            Каталог
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-slate-500 mb-3">
                            Найдите авто из США
                        </p>
                        <Link href="/cars">
                            <Button
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"
                            >
                                Открыть каталог
                                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>

            {/* Orders List */}
            <h2 className="text-lg font-semibold text-white mb-4">
                История заказов
            </h2>

            {orders && orders.length > 0 ? (
                <div className="space-y-4">
                    {orders.map((order) => {
                        const lot = order.lots;
                        const currentStep = getStepIndex(order.status);
                        const progressPct =
                            ((currentStep + 1) / ORDER_STEPS.length) * 100;

                        return (
                            <Card
                                key={order.id}
                                className="border-slate-800/50 bg-slate-900/30 backdrop-blur-sm overflow-hidden"
                            >
                                <CardContent className="p-5">
                                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                                        {/* Image */}
                                        <div className="w-full md:w-32 aspect-[16/10] md:aspect-square rounded-lg bg-slate-800 overflow-hidden shrink-0">
                                            {lot?.images?.[0] ? (
                                                <img
                                                    src={lot.images[0]}
                                                    alt={`${lot.make} ${lot.model}`}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-slate-600">
                                                    <Car className="h-8 w-8" />
                                                </div>
                                            )}
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-3 mb-3">
                                                <div>
                                                    <h3 className="font-semibold text-white">
                                                        {lot
                                                            ? `${lot.make} ${lot.model} ${lot.year}`
                                                            : order.vin}
                                                    </h3>
                                                    <p className="text-xs text-slate-500 mt-0.5">
                                                        VIN: {order.vin}
                                                    </p>
                                                </div>
                                                <div className="text-right shrink-0">
                                                    <p className="text-lg font-bold text-white">
                                                        ₸
                                                        {Number(
                                                            order.total_price_kzt
                                                        ).toLocaleString(
                                                            "ru-RU",
                                                            {
                                                                maximumFractionDigits: 0,
                                                            }
                                                        )}
                                                    </p>
                                                    <p className="text-xs text-slate-500">
                                                        под ключ
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Progress Bar */}
                                            <div className="relative h-1.5 rounded-full bg-slate-800 mb-3 overflow-hidden">
                                                <div
                                                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
                                                    style={{
                                                        width: `${progressPct}%`,
                                                    }}
                                                />
                                            </div>

                                            {/* Steps */}
                                            <div className="flex items-center justify-between gap-1">
                                                {ORDER_STEPS.map(
                                                    (step, idx) => {
                                                        const isActive =
                                                            idx <= currentStep;
                                                        const isCurrent =
                                                            idx === currentStep;
                                                        const StepIcon =
                                                            step.icon;
                                                        return (
                                                            <div
                                                                key={step.key}
                                                                className={`flex flex-col items-center gap-1 ${isCurrent
                                                                    ? "text-blue-400"
                                                                    : isActive
                                                                        ? "text-blue-400/50"
                                                                        : "text-slate-700"
                                                                    }`}
                                                            >
                                                                {isActive ? (
                                                                    <StepIcon
                                                                        className={`h-3.5 w-3.5 ${isCurrent ? "animate-pulse" : ""}`}
                                                                    />
                                                                ) : (
                                                                    <Circle className="h-3.5 w-3.5" />
                                                                )}
                                                                <span className="text-[10px] hidden sm:block">
                                                                    {
                                                                        step.label
                                                                    }
                                                                </span>
                                                            </div>
                                                        );
                                                    }
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card className="border-slate-800/50 bg-slate-900/30">
                    <CardContent className="py-12 text-center">
                        <Package className="h-10 w-10 mx-auto mb-3 text-slate-700" />
                        <p className="text-slate-500 mb-4">
                            У вас пока нет заказов
                        </p>
                        <Link href="/cars">
                            <Button
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                            >
                                Выбрать авто
                                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
