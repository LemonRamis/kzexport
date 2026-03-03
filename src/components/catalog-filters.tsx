"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal, X } from "lucide-react";

type Props = {
    makes: string[];
    fuelTypes: string[];
};

export default function CatalogFilters({ makes, fuelTypes }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentSearch = searchParams.get("q") || "";
    const currentMake = searchParams.get("make") || "";
    const currentFuel = searchParams.get("fuel") || "";
    const currentSort = searchParams.get("sort") || "newest";
    const currentAuction = searchParams.get("auction") || "";

    function updateFilter(key: string, value: string) {
        const params = new URLSearchParams(searchParams.toString());
        if (value && value !== "all") {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`/cars?${params.toString()}`);
    }

    function clearFilters() {
        router.push("/cars");
    }

    const hasFilters = currentSearch || currentMake || currentFuel || currentAuction || currentSort !== "newest";

    return (
        <div className="space-y-4">
            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                    type="text"
                    defaultValue={currentSearch}
                    placeholder="Поиск по марке или модели..."
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            updateFilter("q", (e.target as HTMLInputElement).value);
                        }
                    }}
                    className="w-full rounded-lg border border-slate-800/50 bg-slate-900/50 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                />
            </div>

            {/* Filters row */}
            <div className="flex flex-wrap items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-slate-600 hidden sm:block" />

                <Select value={currentMake || "all"} onValueChange={(v) => updateFilter("make", v)}>
                    <SelectTrigger className="w-auto min-w-[120px] border-slate-800/50 bg-slate-900/50 text-sm text-slate-300 h-9">
                        <SelectValue placeholder="Марка" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="all">Все марки</SelectItem>
                        {makes.map((m) => (
                            <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={currentFuel || "all"} onValueChange={(v) => updateFilter("fuel", v)}>
                    <SelectTrigger className="w-auto min-w-[120px] border-slate-800/50 bg-slate-900/50 text-sm text-slate-300 h-9">
                        <SelectValue placeholder="Топливо" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="all">Все типы</SelectItem>
                        {fuelTypes.map((f) => (
                            <SelectItem key={f} value={f}>{f}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={currentAuction || "all"} onValueChange={(v) => updateFilter("auction", v)}>
                    <SelectTrigger className="w-auto min-w-[100px] border-slate-800/50 bg-slate-900/50 text-sm text-slate-300 h-9">
                        <SelectValue placeholder="Аукцион" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="all">Все аукционы</SelectItem>
                        <SelectItem value="copart">Copart</SelectItem>
                        <SelectItem value="iaai">IAAI</SelectItem>
                    </SelectContent>
                </Select>

                <Select value={currentSort} onValueChange={(v) => updateFilter("sort", v)}>
                    <SelectTrigger className="w-auto min-w-[130px] border-slate-800/50 bg-slate-900/50 text-sm text-slate-300 h-9">
                        <SelectValue placeholder="Сортировка" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="newest">Новые</SelectItem>
                        <SelectItem value="price_asc">Цена ↑</SelectItem>
                        <SelectItem value="price_desc">Цена ↓</SelectItem>
                        <SelectItem value="year_desc">Год ↓</SelectItem>
                        <SelectItem value="year_asc">Год ↑</SelectItem>
                    </SelectContent>
                </Select>

                {hasFilters && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearFilters}
                        className="text-slate-500 hover:text-white h-9 px-2"
                    >
                        <X className="h-4 w-4 mr-1" />
                        Сбросить
                    </Button>
                )}
            </div>
        </div>
    );
}
