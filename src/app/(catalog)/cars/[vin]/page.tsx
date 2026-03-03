import { createClient } from "@/lib/supabase/server";
/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Fuel, Gauge, Calendar, Palette, Navigation, ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { createOrder } from "@/actions/orders";

type Props = {
    params: Promise<{ vin: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { vin } = await params;
    const supabase = await createClient();
    const { data: lot } = await supabase
        .from("lots")
        .select("make, model, year")
        .eq("vin", vin)
        .single();

    if (!lot) return { title: "Авто не найдено" };

    return {
        title: `${lot.make} ${lot.model} ${lot.year}`,
        description: `Купить ${lot.make} ${lot.model} ${lot.year} из США с доставкой в Казахстан.`,
    };
}

export default async function CarDetailPage({ params }: Props) {
    const { vin } = await params;
    const supabase = await createClient();
    const { data: lot } = await supabase
        .from("lots")
        .select("*")
        .eq("vin", vin)
        .single();

    if (!lot) {
        notFound();
    }

    const specs = [
        { icon: Calendar, label: "Год", value: lot.year },
        { icon: Gauge, label: "Двигатель", value: lot.engine_volume_l ? `${lot.engine_volume_l}L` : "—" },
        { icon: Fuel, label: "Топливо", value: lot.fuel_type || "—" },
        { icon: Palette, label: "Цвет", value: lot.color || "—" },
        { icon: Navigation, label: "Пробег", value: lot.mileage_km ? `${lot.mileage_km.toLocaleString()} км` : "—" },
        { icon: ShieldCheck, label: "Аукцион", value: lot.auction_source.toUpperCase() },
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Back */}
            <Link
                href="/cars"
                className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-400 transition-colors mb-6"
            >
                <ArrowLeft className="h-4 w-4" />
                Назад в каталог
            </Link>

            <div className="grid gap-8 lg:grid-cols-5">
                {/* Image */}
                <div className="lg:col-span-3">
                    <div className="aspect-[16/10] rounded-xl bg-slate-800 overflow-hidden">
                        {lot.images && lot.images.length > 0 ? (
                            <img
                                src={lot.images[0]}
                                alt={`${lot.make} ${lot.model}`}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center text-slate-600">
                                <Car className="h-20 w-20" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Info */}
                <div className="lg:col-span-2 space-y-6">
                    <div>
                        <span className="inline-flex items-center rounded-md bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-400 border border-blue-500/20 mb-3">
                            {lot.auction_source.toUpperCase()}
                        </span>
                        <h1 className="text-3xl font-bold text-white">
                            {lot.make} {lot.model}
                        </h1>
                        <p className="text-slate-500 mt-1">VIN: {lot.vin}</p>
                    </div>

                    {/* Price */}
                    <Card className="border-slate-800/50 bg-slate-900/50">
                        <CardContent className="p-5">
                            <div className="flex items-baseline justify-between">
                                <div>
                                    <p className="text-sm text-slate-500">Текущая ставка</p>
                                    <p className="text-3xl font-bold text-white mt-1">
                                        ${lot.current_bid?.toLocaleString("en-US") || "—"}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 space-y-2">
                                <form action={createOrder}>
                                    <input type="hidden" name="vin" value={lot.vin} />
                                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
                                        Оформить заказ
                                    </Button>
                                </form>
                                <Link href={`/calculator?price=${lot.current_bid || ''}&engine=${lot.engine_volume_l || ''}&fuel=${lot.fuel_type === 'Электро' ? 'electric' : 'gasoline'}`} className="block">
                                    <Button
                                        variant="outline"
                                        className="w-full border-slate-700 text-slate-300 hover:bg-slate-800"
                                    >
                                        Рассчитать стоимость «под ключ»
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Specs */}
                    <Card className="border-slate-800/50 bg-slate-900/50">
                        <CardHeader>
                            <CardTitle className="text-lg text-white">Характеристики</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4">
                            {specs.map(({ icon: Icon, label, value }) => (
                                <div key={label} className="space-y-1">
                                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                        <Icon className="h-3.5 w-3.5" />
                                        {label}
                                    </div>
                                    <p className="text-sm font-medium text-white">{value}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Description */}
            {lot.description && (
                <Card className="mt-8 border-slate-800/50 bg-slate-900/50">
                    <CardHeader>
                        <CardTitle className="text-lg text-white">Описание</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-400 leading-relaxed">{lot.description}</p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
