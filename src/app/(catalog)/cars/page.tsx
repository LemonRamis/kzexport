/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Fuel, Gauge } from "lucide-react";
import type { Metadata } from "next";
import CatalogFilters from "@/components/catalog-filters";
import Pagination from "@/components/pagination";

const PAGE_SIZE = 12;

export const metadata: Metadata = {
    title: "Каталог авто",
    description: "Автомобили с аукционов Copart и IAAI для импорта в Казахстан.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function CarsPage({ searchParams }: { searchParams: SearchParams }) {
    const params = await searchParams;
    const q = typeof params.q === "string" ? params.q : "";
    const make = typeof params.make === "string" ? params.make : "";
    const fuel = typeof params.fuel === "string" ? params.fuel : "";
    const auction = typeof params.auction === "string" ? params.auction : "";
    const sort = typeof params.sort === "string" ? params.sort : "newest";
    const page = Math.max(1, parseInt(typeof params.page === "string" ? params.page : "1", 10) || 1);
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    const supabase = await createClient();

    // Build query
    let query = supabase.from("lots").select("*").eq("is_active", true);

    if (q) {
        query = query.or(`make.ilike.%${q}%,model.ilike.%${q}%`);
    }
    if (make) {
        query = query.eq("make", make);
    }
    if (fuel) {
        query = query.eq("fuel_type", fuel);
    }
    if (auction) {
        query = query.eq("auction_source", auction as "copart" | "iaai");
    }

    // Sort
    switch (sort) {
        case "price_asc":
            query = query.order("current_bid", { ascending: true });
            break;
        case "price_desc":
            query = query.order("current_bid", { ascending: false });
            break;
        case "year_desc":
            query = query.order("year", { ascending: false });
            break;
        case "year_asc":
            query = query.order("year", { ascending: true });
            break;
        default:
            query = query.order("created_at", { ascending: false });
    }

    // Get total count for pagination
    const countQuery = supabase.from("lots").select("vin", { count: "exact", head: true }).eq("is_active", true);
    if (q) countQuery.or(`make.ilike.%${q}%,model.ilike.%${q}%`);
    if (make) countQuery.eq("make", make);
    if (fuel) countQuery.eq("fuel_type", fuel);
    if (auction) countQuery.eq("auction_source", auction as "copart" | "iaai");
    const { count: totalCount } = await countQuery;
    const totalPages = Math.ceil((totalCount || 0) / PAGE_SIZE);

    const { data: lots } = await query.range(from, to);

    // Get filter options
    const { data: allLots } = await supabase
        .from("lots")
        .select("make, fuel_type")
        .eq("is_active", true);

    const makes = [...new Set(allLots?.map((l) => l.make).filter(Boolean))].sort() as string[];
    const fuelTypes = [...new Set(allLots?.map((l) => l.fuel_type).filter(Boolean))].sort() as string[];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-white">Каталог авто</h1>
                <p className="text-slate-500 mt-1">
                    {totalCount || 0} автомобилей
                    {q && ` по запросу «${q}»`}
                    {totalPages > 1 && ` • стр. ${page} из ${totalPages}`}
                </p>
            </div>

            {/* Filters */}
            <div className="mb-6">
                <Suspense fallback={null}>
                    <CatalogFilters makes={makes} fuelTypes={fuelTypes} />
                </Suspense>
            </div>

            {/* Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {lots?.map((lot) => (
                    <Link key={lot.vin} href={`/cars/${lot.vin}`}>
                        <Card className="group border-slate-800/50 bg-slate-900/50 overflow-hidden transition-all hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-0.5">
                            {/* Image */}
                            <div className="relative aspect-[16/10] bg-slate-800 overflow-hidden">
                                {lot.images && lot.images.length > 0 ? (
                                    <img
                                        src={lot.images[0]}
                                        alt={`${lot.make} ${lot.model}`}
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-slate-600">
                                        <Car className="h-12 w-12" />
                                    </div>
                                )}
                                <div className="absolute top-3 left-3">
                                    <span className="inline-flex items-center rounded-md bg-slate-900/80 backdrop-blur-sm px-2 py-1 text-xs font-medium text-blue-400 border border-blue-500/20">
                                        {lot.auction_source.toUpperCase()}
                                    </span>
                                </div>
                            </div>

                            <CardContent className="p-4 space-y-3">
                                <div>
                                    <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                                        {lot.make} {lot.model}
                                    </h3>
                                    <p className="text-sm text-slate-500">{lot.year} • VIN: {lot.vin.slice(-6)}</p>
                                </div>

                                <div className="flex items-center gap-4 text-xs text-slate-500">
                                    {lot.engine_volume_l && (
                                        <span className="flex items-center gap-1">
                                            <Gauge className="h-3.5 w-3.5" />
                                            {lot.engine_volume_l}L
                                        </span>
                                    )}
                                    {lot.fuel_type && (
                                        <span className="flex items-center gap-1">
                                            <Fuel className="h-3.5 w-3.5" />
                                            {lot.fuel_type}
                                        </span>
                                    )}
                                    {lot.color && <span>{lot.color}</span>}
                                </div>

                                <div className="pt-2 border-t border-slate-800/50">
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-lg font-bold text-white">
                                            ${lot.current_bid?.toLocaleString("en-US") || "—"}
                                        </span>
                                        <span className="text-xs text-slate-600">текущая ставка</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>

            {(!lots || lots.length === 0) && (
                <div className="text-center py-20 text-slate-500">
                    <Car className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Автомобили не найдены.</p>
                    <p className="text-sm mt-1 text-slate-600">Попробуйте изменить фильтры.</p>
                </div>
            )}

            {/* Pagination */}
            <Suspense fallback={null}>
                <Pagination currentPage={page} totalPages={totalPages} />
            </Suspense>
        </div>
    );
}
