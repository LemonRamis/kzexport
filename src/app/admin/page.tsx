import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ShoppingCart, Car, DollarSign, MessageSquare, Download } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function AdminDashboardPage() {
    const supabase = await createClient();

    // Fetch stats in parallel
    const [
        { count: usersCount },
        { count: activeLotsCount },
        { data: orders },
        { count: leadsCount },
    ] = await Promise.all([
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase.from("lots").select("*", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("orders").select("total_price_kzt, status"),
        supabase.from("leads").select("*", { count: "exact", head: true }),
    ]);

    const totalOrders = orders?.length || 0;
    const totalRevenueKzt = orders?.reduce((sum, order) => sum + Number(order.total_price_kzt || 0), 0) || 0;
    const totalRevenueUsd = totalRevenueKzt / 470;
    const totalLeads = leadsCount || 0;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">Панель управления</h1>
                    <p className="text-slate-500 mt-1">Аналитика и сводка по платформе</p>
                </div>
                <div className="flex gap-4">
                    <Link href="/admin/leads" className="block p-6 rounded-xl border border-purple-500/20 bg-purple-500/5 hover:bg-purple-500/10 transition-colors">
                        <div className="flex items-center gap-3 text-purple-400 mb-2">
                            <MessageSquare className="w-5 h-5" />
                            <h3 className="font-semibold text-lg">Управление заявками</h3>
                        </div>
                        <p className="text-sm text-slate-400">Обработка заявок с формы на Главной странице. Связь с лидами.</p>
                    </Link>

                    <Link href="/admin/import" className="block p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 transition-colors">
                        <div className="flex items-center gap-3 text-emerald-400 mb-2">
                            <Download className="w-5 h-5" />
                            <h3 className="font-semibold text-lg">Парсинг Аукционов</h3>
                        </div>
                        <p className="text-sm text-slate-400">API Интеграция с базой Copart и IAAI. Стягивание фото и характеристик по VIN.</p>
                    </Link>
                    <Link href="/dashboard">
                        <Button variant="outline" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800">
                            В кабинет клиента
                        </Button>
                    </Link>
                    <Link href="/admin/orders">
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                            Все заказы
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                {/* Orders Metric */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">
                            Всего заказов
                        </CardTitle>
                        <ShoppingCart className="h-4 w-4 text-blue-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">{totalOrders}</div>
                        <p className="text-xs text-slate-500 mt-1">Оформлено на платформе</p>
                    </CardContent>
                </Card>

                {/* Revenue Metric (USD) */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">
                            Общая сумма (USD)
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-emerald-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">
                            ${totalRevenueUsd.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                        </div>
                        <p className="text-xs text-emerald-500/70 mt-1">Сумма всех авто</p>
                    </CardContent>
                </Card>

                {/* Users Metric */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">
                            Пользователи
                        </CardTitle>
                        <Users className="h-4 w-4 text-purple-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">{usersCount || 0}</div>
                        <p className="text-xs text-slate-500 mt-1">Зарегистрировано</p>
                    </CardContent>
                </Card>

                {/* Cars Metric */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">
                            Автомобили
                        </CardTitle>
                        <Car className="h-4 w-4 text-orange-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">{activeLotsCount || 0}</div>
                        <p className="text-xs text-slate-500 mt-1">Активных лотов в каталоге</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Placeholder for future charts or recent activity */}
                <Card className="border-slate-800/50 bg-slate-900/50">
                    <CardHeader>
                        <CardTitle className="text-white">Сумма в Тенге</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-emerald-400">
                            ₸{totalRevenueKzt.toLocaleString("ru-RU", { maximumFractionDigits: 0 })}
                        </div>
                        <p className="text-sm text-slate-400 mt-2">
                            Эквивалент общей стоимости всех заказов в KZT по текущему курсу.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
