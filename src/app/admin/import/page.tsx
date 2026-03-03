"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, Loader2, Download, AlertCircle, CheckCircle } from "lucide-react";
import { importLotFromApi } from "@/actions/admin-import";

export default function AdminImportPage() {
    const [vin, setVin] = useState("");
    const [pending, setPending] = useState(false);
    const [result, setResult] = useState<any>(null);

    async function handleImport(e: React.FormEvent) {
        e.preventDefault();
        setPending(true);
        setResult(null);

        const res = await importLotFromApi(vin);
        setResult(res);
        setPending(false);

        if (res.success) {
            setVin("");
        }
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-3xl font-bold text-white mb-2">Парсинг и Импорт Аукционов</h1>
            <p className="text-slate-400 mb-8">
                Получите данные автомобиля (фото, характеристики, ставки) напрямую из баз Copart, IAAI или Manheim по VIN-номеру.
            </p>

            <Card className="bg-slate-900 border-slate-800 mb-8">
                <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                        <Search className="w-5 h-5 text-blue-400" />
                        Поиск лота
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                        Введите VIN код (17 символов) или номер лота на аукционе.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleImport} className="flex gap-4">
                        <div className="flex-1">
                            <Label htmlFor="vin" className="sr-only">VIN или номер лота</Label>
                            <Input
                                id="vin"
                                placeholder="Например: 1C4HJXD6XMW55..."
                                value={vin}
                                onChange={(e) => setVin(e.target.value)}
                                className="bg-slate-950 border-slate-800 text-white h-12 uppercase"
                                required
                            />
                        </div>
                        <Button
                            type="submit"
                            disabled={pending || vin.length < 5}
                            className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8 min-w-[160px]"
                        >
                            {pending ? (
                                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Поиск API...</>
                            ) : (
                                <><Download className="w-4 h-4 mr-2" /> Импорт в Базу</>
                            )}
                        </Button>
                    </form>

                    {result?.error && (
                        <div className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-3 text-red-400">
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                            <div>
                                <p className="font-medium">Ошибка импорта</p>
                                <p className="text-sm">{result.error}</p>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {result?.success && result?.lot && (
                <Card className="bg-emerald-500/5 border-emerald-500/20 overflow-hidden">
                    <div className="bg-emerald-500/10 border-b border-emerald-500/20 px-6 py-4 flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                        <h3 className="font-semibold text-emerald-400">Лот успешно добавлен в каталог!</h3>
                    </div>
                    <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                            {result.lot.images?.[0] ? (
                                <img src={result.lot.images[0]} alt="Car preview" className="w-full md:w-64 h-48 object-cover rounded-lg border border-slate-800" />
                            ) : (
                                <div className="w-full md:w-64 h-48 bg-slate-800 rounded-lg flex items-center justify-center text-slate-500">
                                    Нет фото
                                </div>
                            )}

                            <div className="flex-1 space-y-4">
                                <div>
                                    <div className="text-sm text-slate-400 uppercase tracking-wider mb-1">
                                        {result.lot.auction_source} • {result.lot.vin}
                                    </div>
                                    <h2 className="text-2xl font-bold text-white">{result.lot.title}</h2>
                                </div>
                                <div className="flex flex-wrap gap-4 text-sm">
                                    <div className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2">
                                        <div className="text-slate-500 mb-1">Текущая ставка</div>
                                        <div className="text-blue-400 font-semibold text-lg flex items-center">
                                            ${result.lot.current_bid?.toLocaleString()}
                                        </div>
                                    </div>
                                    <div className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2">
                                        <div className="text-slate-500 mb-1">Пробег</div>
                                        <div className="text-white font-medium">{result.lot.odometer?.toLocaleString()} mi</div>
                                    </div>
                                    <div className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2">
                                        <div className="text-slate-500 mb-1">Двигатель</div>
                                        <div className="text-white font-medium">{result.lot.engine_volume_l} л</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
