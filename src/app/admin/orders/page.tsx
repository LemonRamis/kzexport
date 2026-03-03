/* eslint-disable @next/next/no-img-element */
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Car,
    ShoppingCart,
    CheckCircle2,
    Truck,
    Ship,
    ShieldCheck,
    MapPin,
    ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { updateOrderStatus } from "@/actions/admin-orders";

const ORDER_STATUSES = [
    { value: "bidding", label: "Торги", icon: ShoppingCart, color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20" },
    { value: "won", label: "Выиграно", icon: CheckCircle2, color: "text-green-400 bg-green-500/10 border-green-500/20" },
    { value: "shipping_usa", label: "Доставка США", icon: Truck, color: "text-orange-400 bg-orange-500/10 border-orange-500/20" },
    { value: "ocean_transit", label: "Океан", icon: Ship, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
    { value: "customs_kz", label: "Таможня", icon: ShieldCheck, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
    { value: "delivered_almaty", label: "Доставлено", icon: MapPin, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
];

export default async function AdminOrdersPage() {
    const supabase = await createClient();
    const { data: orders } = await supabase
        .from("orders")
        .select("*, lots(make, model, year, images), profiles(full_name)")
        .order("created_at", { ascending: false });

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center gap-4 mb-8">
                <Link href="/dashboard">
                    <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                        <ArrowLeft className="h-4 w-4 mr-1" />
                        Назад
                    </Button>
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-white">Управление заказами</h1>
                    <p className="text-sm text-slate-500">{orders?.length || 0} заказов</p>
                </div>
            </div>

            {/* Status legend */}
            <div className="flex flex-wrap gap-2 mb-6">
                {ORDER_STATUSES.map((s) => {
                    const Icon = s.icon;
                    return (
                        <span
                            key={s.value}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${s.color}`}
                        >
                            <Icon className="h-3 w-3" />
                            {s.label}
                        </span>
                    );
                })}
            </div>

            {/* Orders table */}
            <div className="space-y-3">
                {orders?.map((order) => {
                    const lot = order.lots;
                    const currentStatus = ORDER_STATUSES.find((s) => s.value === order.status);
                    const StatusIcon = currentStatus?.icon || ShoppingCart;

                    return (
                        <Card
                            key={order.id}
                            className="border-slate-800/50 bg-slate-900/30"
                        >
                            <CardContent className="p-4">
                                <div className="flex flex-col md:flex-row md:items-center gap-4">
                                    {/* Image */}
                                    <div className="w-16 h-16 rounded-lg bg-slate-800 overflow-hidden shrink-0">
                                        {lot?.images?.[0] ? (
                                            <img
                                                src={lot.images[0]}
                                                alt={`${lot.make} ${lot.model}`}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-slate-600">
                                                <Car className="h-5 w-5" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-medium text-white text-sm">
                                                {lot ? `${lot.make} ${lot.model} ${lot.year}` : order.vin}
                                            </h3>
                                            <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs ${currentStatus?.color}`}>
                                                <StatusIcon className="h-3 w-3" />
                                                {currentStatus?.label}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4 mt-1 text-xs text-slate-500">
                                            <span>VIN: {order.vin}</span>
                                            <span>Клиент: {(order.profiles as { full_name: string | null })?.full_name || "—"}</span>
                                            <span>₸{Number(order.total_price_kzt).toLocaleString("ru-RU", { maximumFractionDigits: 0 })}</span>
                                        </div>
                                    </div>

                                    {/* Status changer */}
                                    <div className="flex flex-wrap gap-1 shrink-0">
                                        {ORDER_STATUSES.map((s) => {
                                            const isActive = order.status === s.value;
                                            const Icon = s.icon;
                                            return (
                                                <form key={s.value} action={updateOrderStatus}>
                                                    <input type="hidden" name="orderId" value={order.id} />
                                                    <input type="hidden" name="status" value={s.value} />
                                                    <button
                                                        type="submit"
                                                        title={s.label}
                                                        disabled={isActive}
                                                        className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition-all ${isActive
                                                            ? s.color + " cursor-default"
                                                            : "border-slate-700 bg-slate-800/50 text-slate-600 hover:border-slate-600 hover:text-slate-400"
                                                            }`}
                                                    >
                                                        <Icon className="h-3.5 w-3.5" />
                                                    </button>
                                                </form>
                                            );
                                        })}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}

                {(!orders || orders.length === 0) && (
                    <div className="text-center py-16 text-slate-500">
                        Заказов пока нет.
                    </div>
                )}
            </div>
        </div>
    );
}
